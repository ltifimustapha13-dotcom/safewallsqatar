<?php
/* Safe Walls Qatar visitor counter (Apache / cPanel / Bluehost). Only the owner can see the numbers.
   POST /api/visits                      -> counts one opening (public visitors get {"ok":true} only)
   GET  /api/visits  + X-Owner-Key header -> {"total":N,"last":"ISO time of the latest visitor opening"}
   Owner devices (sending the key) are not counted.
   Data: api/data/visits.json (blocked from the web by api/data/.htaccess). */

// Owner password: put your own password between the quotes. While it is empty, nobody can see the numbers.
$OWNER_KEY = '';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');

$file = __DIR__ . '/data/visits.json';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method !== 'GET' && $method !== 'POST') { http_response_code(405); echo '{"error":"method"}'; exit; }

$given = (string)($_SERVER['HTTP_X_OWNER_KEY'] ?? '');
$owner = $given !== '' && $OWNER_KEY !== '' && hash_equals($OWNER_KEY, $given);
if ($method === 'GET' && !$owner) { usleep(400000); http_response_code(403); echo '{"error":"forbidden"}'; exit; }

$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
$bot = $ua === '' || preg_match('/bot|crawl|spider|slurp|preview|lighthouse|headless|curl|wget|python|monitor|uptime/i', $ua);

$fp = @fopen($file, 'c+');
if (!$fp) { http_response_code(503); echo '{"error":"storage"}'; exit; }
flock($fp, LOCK_EX);
$d = json_decode(stream_get_contents($fp) ?: '{}', true);
if (!is_array($d)) $d = [];
$total = isset($d['total']) ? (int)$d['total'] : 0;
$last = isset($d['last']) ? (string)$d['last'] : null;
if ($method === 'POST' && !$owner && !$bot) {
  $total++;
  ftruncate($fp, 0); rewind($fp);
  fwrite($fp, json_encode(['total' => $total, 'last' => gmdate('Y-m-d\TH:i:s\Z')]));
  fflush($fp);
}
flock($fp, LOCK_UN);
fclose($fp);
echo $owner ? json_encode(['total' => $total, 'last' => $last]) : '{"ok":true}';
