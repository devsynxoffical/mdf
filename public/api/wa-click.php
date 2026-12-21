<?php
/**
 * WhatsApp click counter for milliondollarfunnels.us (works without GA4).
 *
 * POST (sent by the site on every WhatsApp link click):
 *   {"page": "/lead-generation/dental", "placement": "hero", "ref": "https://..."}
 *   Each click is appended to <domain folder>/leads/whatsapp-clicks.csv, one level
 *   ABOVE public_html, so it is never web-accessible.
 *
 * GET  /api/wa-click.php?key=YOUR_KEY   -> click report (totals, by page, by placement, latest clicks)
 * GET  /api/wa-click.php?key=YOUR_KEY&format=csv -> download the raw CSV
 *   The key can be changed by adding 'stats_key' => '...' to lead-config.php.
 */
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');

$base = dirname(__DIR__, 2); // folder that contains public_html
$cfgFile = $base . '/lead-config.php';
$cfg = is_file($cfgFile) ? (include $cfgFile) : [];
if (!is_array($cfg)) $cfg = [];
$statsKey = (string)($cfg['stats_key'] ?? '0e8c1fa2c16eafbcb746eb7f');
$dir = $base . '/leads';
$csv = $dir . '/whatsapp-clicks.csv';

function clean($v, $max = 300) {
  $v = trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', (string)$v));
  $v = function_exists('mb_substr') ? mb_substr($v, 0, $max) : substr($v, 0, $max);
  return preg_match('/^[=+\-@]/', $v) ? "'" . $v : $v; // CSV-injection safe
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'POST') {
  header('Content-Type: application/json; charset=utf-8');
  $ua = (string)($_SERVER['HTTP_USER_AGENT'] ?? '');
  if ($ua === '' || preg_match('/bot|crawl|spider|slurp|preview|headless|lighthouse/i', $ua)) { echo '{"ok":true}'; exit; }
  $raw = file_get_contents('php://input', false, null, 0, 4000);
  $d = json_decode($raw ?: '', true);
  if (!is_array($d)) { http_response_code(400); echo '{"ok":false}'; exit; }
  $page = clean($d['page'] ?? '', 200);
  if ($page === '' || $page[0] !== '/') $page = '/';
  $placement = clean($d['placement'] ?? 'link', 40);
  $ref = (string)($d['ref'] ?? '');
  $refHost = $ref !== '' ? (parse_url($ref, PHP_URL_HOST) ?: '') : '';
  $ip = (string)($_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '');
  $ip = trim(explode(',', $ip)[0]);
  $visitor = substr(hash('sha256', $ip . '|' . $ua . '|' . gmdate('Y-m-d')), 0, 12); // daily, anonymous
  $mobile = preg_match('/Mobi|Android|iPhone|iPad/i', $ua) ? 'mobile' : 'desktop';
  $row = [gmdate('c'), $page, $placement, clean($refHost, 120), $mobile, $visitor];
  if (!is_dir($dir)) @mkdir($dir, 0700, true);
  if (is_dir($dir) && ($fh = @fopen($csv, 'a'))) {
    if (flock($fh, LOCK_EX)) {
      if (filesize($csv) === 0) fputcsv($fh, ['time_utc', 'page', 'placement', 'came_from', 'device', 'visitor']);
      fputcsv($fh, $row);
      flock($fh, LOCK_UN);
    }
    fclose($fh);
  }
  echo '{"ok":true}';
  exit;
}

// ---- Report (GET with key) ----
if (!hash_equals($statsKey, (string)($_GET['key'] ?? ''))) {
  http_response_code(403);
  header('Content-Type: text/plain; charset=utf-8');
  echo "Forbidden";
  exit;
}

$rows = [];
if (is_file($csv) && ($fh = fopen($csv, 'r'))) {
  $head = fgetcsv($fh);
  while (($r = fgetcsv($fh)) !== false) if (count($r) >= 6) $rows[] = $r;
  fclose($fh);
}

if (($_GET['format'] ?? '') === 'csv') {
  header('Content-Type: text/csv; charset=utf-8');
  header('Content-Disposition: attachment; filename="whatsapp-clicks.csv"');
  if (is_file($csv)) readfile($csv); else echo "time_utc,page,placement,came_from,device,visitor\n";
  exit;
}
if (($_GET['format'] ?? '') === 'json') {
  header('Content-Type: application/json; charset=utf-8');
}

$now = time();
$today = gmdate('Y-m-d');
$tot = ['all' => 0, 'today' => 0, 'd7' => 0, 'd30' => 0];
$people = ['all' => [], 'today' => [], 'd7' => [], 'd30' => []];
$byPage = []; $byPlace = []; $byDay = [];
foreach ($rows as $r) {
  $t = strtotime($r[0]); $age = $now - $t; $v = $r[5];
  $tot['all']++; $people['all'][$v . substr($r[0], 0, 10)] = 1;
  if (substr($r[0], 0, 10) === $today) { $tot['today']++; $people['today'][$v] = 1; }
  if ($age <= 7 * 86400) { $tot['d7']++; $people['d7'][$v . substr($r[0], 0, 10)] = 1; }
  if ($age <= 30 * 86400) { $tot['d30']++; $people['d30'][$v . substr($r[0], 0, 10)] = 1; }
  $byPage[$r[1]] = ($byPage[$r[1]] ?? 0) + 1;
  $byPlace[$r[2]] = ($byPlace[$r[2]] ?? 0) + 1;
  $day = substr($r[0], 0, 10); $byDay[$day] = ($byDay[$day] ?? 0) + 1;
}
arsort($byPage); arsort($byPlace); krsort($byDay);
$uniq = array_map('count', $people);

if (($_GET['format'] ?? '') === 'json') {
  echo json_encode(['clicks' => $tot, 'people' => $uniq, 'by_page' => $byPage, 'by_placement' => $byPlace, 'by_day' => $byDay]);
  exit;
}

header('Content-Type: text/html; charset=utf-8');
$h = function ($s) { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); };
$k = $h($statsKey);
?><!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>WhatsApp clicks</title>
<style>
body{margin:0;background:#070B1E;color:#fff;font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
.w{max-width:960px;margin:0 auto;padding:28px 16px}
h1{font-size:24px;margin:0 0 4px}p.s{color:#9DB7FF;margin:0 0 22px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:26px}
.c{background:#0E1530;border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:16px}
.c b{display:block;font-size:30px;color:#fff}.c span{color:#9DB7FF;font-size:13px}.c i{display:block;font-style:normal;color:#94a3b8;font-size:12.5px;margin-top:2px}
h2{font-size:17px;margin:26px 0 10px}
table{width:100%;border-collapse:collapse;background:#fff;color:#070B1E;border-radius:12px;overflow:hidden}
th,td{text-align:left;padding:9px 12px;border-bottom:1px solid #e2e8f0;font-size:14px;word-break:break-word}
th{background:#1254EC;color:#fff;font-weight:600}td.n{text-align:right;font-weight:700;width:90px}
a{color:#9DB7FF}
</style></head><body><div class="w">
<h1>WhatsApp button clicks</h1>
<p class="s">milliondollarfunnels.us · times in UTC · <a href="?key=<?= $k ?>&amp;format=csv">Download CSV</a></p>
<div class="cards">
<div class="c"><b><?= $tot['today'] ?></b><span>Today</span><i><?= $uniq['today'] ?> people</i></div>
<div class="c"><b><?= $tot['d7'] ?></b><span>Last 7 days</span><i><?= $uniq['d7'] ?> people</i></div>
<div class="c"><b><?= $tot['d30'] ?></b><span>Last 30 days</span><i><?= $uniq['d30'] ?> people</i></div>
<div class="c"><b><?= $tot['all'] ?></b><span>All time</span><i><?= $uniq['all'] ?> people</i></div>
</div>
<h2>Clicks by page</h2>
<table><tr><th>Page</th><th class="n">Clicks</th></tr>
<?php if (!$byPage) echo '<tr><td colspan="2">No clicks yet</td></tr>'; foreach ($byPage as $p => $n) echo '<tr><td><a style="color:#1254EC" href="' . $h($p) . '" target="_blank" rel="noopener">' . $h($p) . '</a></td><td class="n">' . $n . '</td></tr>'; ?>
</table>
<h2>Clicks by button</h2>
<table><tr><th>Button</th><th class="n">Clicks</th></tr>
<?php if (!$byPlace) echo '<tr><td colspan="2">No clicks yet</td></tr>'; foreach ($byPlace as $p => $n) echo '<tr><td>' . $h($p) . '</td><td class="n">' . $n . '</td></tr>'; ?>
</table>
<h2>Clicks by day</h2>
<table><tr><th>Day</th><th class="n">Clicks</th></tr>
<?php if (!$byDay) echo '<tr><td colspan="2">No clicks yet</td></tr>'; foreach (array_slice($byDay, 0, 60, true) as $p => $n) echo '<tr><td>' . $h($p) . '</td><td class="n">' . $n . '</td></tr>'; ?>
</table>
<h2>Latest 50 clicks</h2>
<table><tr><th>Time</th><th>Page</th><th>Button</th><th>Came from</th><th>Device</th></tr>
<?php if (!$rows) echo '<tr><td colspan="5">No clicks yet</td></tr>'; foreach (array_slice(array_reverse($rows), 0, 50) as $r) echo '<tr><td>' . $h(str_replace(['T', '+00:00'], [' ', ''], $r[0])) . '</td><td>' . $h($r[1]) . '</td><td>' . $h($r[2]) . '</td><td>' . $h($r[3] ?: 'direct') . '</td><td>' . $h($r[4]) . '</td></tr>'; ?>
</table>
</div></body></html>
