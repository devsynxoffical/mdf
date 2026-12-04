<?php
/**
 * Million Dollar Funnel™ MCP server (Model Context Protocol, Streamable HTTP transport).
 * Public and read-only: it answers questions about the business from public site data.
 * Endpoint: https://milliondollarfunnels.us/mcp (rewritten here by .htaccess).
 * Data: mcp-data.json, generated at build time from the same data as the pages.
 */

const SERVER_NAME = 'milliondollarfunnels';
const SERVER_TITLE = 'Million Dollar Funnel™';
const SERVER_VERSION = '1.0.0';
const PROTOCOL_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version');
header('Access-Control-Expose-Headers: Mcp-Session-Id');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($method !== 'POST') {
    // No server-to-client stream: this server only answers requests.
    http_response_code(405);
    header('Allow: POST, OPTIONS');
    header('Content-Type: application/json');
    echo json_encode([
        'name' => SERVER_TITLE . ' MCP server',
        'transport' => 'streamable-http',
        'usage' => 'POST JSON-RPC 2.0 messages to this URL. Server card: https://milliondollarfunnels.us/.well-known/mcp/server-card.json',
    ]);
    exit;
}

$raw = file_get_contents('php://input');
if (strlen($raw) > 65536) {
    reply_error(null, -32600, 'Request too large', 413);
}
$msg = json_decode($raw, true);
if (!is_array($msg) || ($msg['jsonrpc'] ?? null) !== '2.0' || !isset($msg['method'])) {
    reply_error(null, -32600, 'Invalid JSON-RPC request', 400);
}

$id = $msg['id'] ?? null;
$rpc = (string) $msg['method'];
$params = is_array($msg['params'] ?? null) ? $msg['params'] : [];

// Notifications (no id) get no body.
if (!array_key_exists('id', $msg)) {
    http_response_code(202);
    exit;
}

$data = load_data();

switch ($rpc) {
    case 'initialize':
        $asked = (string) ($params['protocolVersion'] ?? '');
        reply($id, [
            'protocolVersion' => in_array($asked, PROTOCOL_VERSIONS, true) ? $asked : PROTOCOL_VERSIONS[0],
            'capabilities' => ['tools' => ['listChanged' => false], 'resources' => ['listChanged' => false]],
            'serverInfo' => ['name' => SERVER_NAME, 'title' => SERVER_TITLE, 'version' => SERVER_VERSION],
            'instructions' => 'Read-only facts about Million Dollar Funnel™, a done-for-you sales funnel agency: services, process, FAQ, contact details and a search over the site pages. To start a project, send people to the booking link from get_business_info.',
        ]);
    case 'ping':
        reply($id, new stdClass());
    case 'tools/list':
        reply($id, ['tools' => tool_defs()]);
    case 'tools/call':
        $name = (string) ($params['name'] ?? '');
        $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];
        reply($id, call_tool($name, $args, $data));
    case 'resources/list':
        reply($id, ['resources' => [
            ['uri' => 'https://milliondollarfunnels.us/index.md', 'name' => 'homepage', 'title' => 'Homepage (Markdown)', 'mimeType' => 'text/markdown'],
            ['uri' => 'https://milliondollarfunnels.us/llms.txt', 'name' => 'llms', 'title' => 'llms.txt summary', 'mimeType' => 'text/plain'],
        ]]);
    case 'resources/read':
        $uri = (string) ($params['uri'] ?? '');
        $files = [
            'https://milliondollarfunnels.us/index.md' => ['index.md', 'text/markdown'],
            'https://milliondollarfunnels.us/llms.txt' => ['llms.txt', 'text/plain'],
        ];
        if (!isset($files[$uri])) {
            reply_error($id, -32002, 'Resource not found');
        }
        $text = @file_get_contents(__DIR__ . '/../' . $files[$uri][0]);
        reply($id, ['contents' => [['uri' => $uri, 'mimeType' => $files[$uri][1], 'text' => $text === false ? '' : $text]]]);
    default:
        reply_error($id, -32601, 'Method not found: ' . $rpc);
}

function tool_defs(): array
{
    $ro = ['readOnlyHint' => true, 'openWorldHint' => false];
    $none = ['type' => 'object', 'properties' => new stdClass(), 'additionalProperties' => false];
    return [
        ['name' => 'get_business_info', 'title' => 'Business info and contact', 'description' => 'Name, description, founder, prices, areas served and how to contact or book a call with Million Dollar Funnel™.', 'inputSchema' => $none, 'annotations' => $ro],
        ['name' => 'list_services', 'title' => 'List services', 'description' => 'All services with a one-line description and the URL of each service page.', 'inputSchema' => $none, 'annotations' => $ro],
        ['name' => 'get_process', 'title' => 'Build process', 'description' => 'The five steps used to build and launch a funnel, with what each step includes.', 'inputSchema' => $none, 'annotations' => $ro],
        ['name' => 'get_faq', 'title' => 'Frequently asked questions', 'description' => 'Common questions about who it is for, what is built, timelines and how working together goes.', 'inputSchema' => $none, 'annotations' => $ro],
        [
            'name' => 'search_site',
            'title' => 'Search the site',
            'description' => 'Find service, industry and guide pages on milliondollarfunnels.us that match a query. Returns titles, URLs and descriptions.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'query' => ['type' => 'string', 'description' => 'Words to look for, e.g. "VSL funnel" or "roofing leads"'],
                    'limit' => ['type' => 'integer', 'minimum' => 1, 'maximum' => 20, 'description' => 'Maximum results (default 8)'],
                ],
                'required' => ['query'],
                'additionalProperties' => false,
            ],
            'annotations' => $ro,
        ],
    ];
}

function call_tool(string $name, array $args, array $data): array
{
    switch ($name) {
        case 'get_business_info':
            return tool_result($data['business'] ?? []);
        case 'list_services':
            return tool_result(['services' => $data['services'] ?? []]);
        case 'get_process':
            return tool_result(['steps' => $data['process'] ?? []]);
        case 'get_faq':
            return tool_result(['faq' => $data['faq'] ?? []]);
        case 'search_site':
            $q = trim(mb_strtolower((string) ($args['query'] ?? '')));
            if ($q === '') {
                return tool_result(['error' => 'query is required'], true);
            }
            $limit = max(1, min(20, (int) ($args['limit'] ?? 8)));
            $words = array_values(array_filter(array_map(fn ($w) => mb_strlen($w) > 3 ? preg_replace('/s$/u', '', $w) : $w, preg_split('/\s+/', $q)), fn ($w) => mb_strlen($w) > 1));
            $hits = [];
            foreach ($data['pages'] ?? [] as $p) {
                $title = mb_strtolower($p['title'] ?? '');
                $hay = $title . ' ' . mb_strtolower($p['description'] ?? '') . ' ' . mb_strtolower($p['url'] ?? '');
                $score = 0;
                foreach ($words as $w) {
                    if (mb_strpos($title, $w) !== false) $score += 3;
                    elseif (mb_strpos($hay, $w) !== false) $score += 1;
                }
                if ($score > 0) $hits[] = [$score, $p];
            }
            usort($hits, fn ($a, $b) => $b[0] <=> $a[0]);
            return tool_result(['query' => $q, 'results' => array_map(fn ($h) => $h[1], array_slice($hits, 0, $limit))]);
        default:
            return tool_result(['error' => 'Unknown tool: ' . $name], true);
    }
}

function tool_result($payload, bool $isError = false): array
{
    return [
        'content' => [['type' => 'text', 'text' => json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT)]],
        'structuredContent' => $payload,
        'isError' => $isError,
    ];
}

function load_data(): array
{
    $json = @file_get_contents(__DIR__ . '/mcp-data.json');
    $d = $json ? json_decode($json, true) : null;
    return is_array($d) ? $d : [];
}

function reply($id, $result): void
{
    header('Content-Type: application/json');
    echo json_encode(['jsonrpc' => '2.0', 'id' => $id, 'result' => $result], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function reply_error($id, int $code, string $message, int $http = 200): void
{
    http_response_code($http);
    header('Content-Type: application/json');
    echo json_encode(['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]], JSON_UNESCAPED_SLASHES);
    exit;
}
