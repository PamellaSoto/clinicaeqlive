<?php
/**
 * Eqlive — Envio de questionário via CallMeBot
 *
 * CONFIGURAÇÃO:
 *   1. Ative a CallMeBot no seu WhatsApp:
 *      - Adicione o contato +34 644 44 49 16 (CallMeBot) na agenda
 *      - Envie a mensagem: "I allow callmebot to send me messages"
 *      - Você receberá sua API key em segundos
 *
 *   2. Preencha as constantes abaixo com seus dados.
 *
 *   3. Faça upload de send.php e eqlive-form.html na mesma pasta do WordPress
 *      (ou em qualquer diretório público do servidor).
 */

// ── CONFIGURAÇÕES ──────────────────────────────────────────────
define('WA_PHONE',   '5513991685115');   // Seu número: DDI + DDD + número, sem espaços ou +
define('WA_API_KEY', '1209947');     // API key recebida da CallMeBot
define('SECRET_TOKEN', '');              // Opcional: token para bloquear chamadas externas
// ───────────────────────────────────────────────────────────────

header('Content-Type: application/json; charset=utf-8');

// Só aceita POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Método não permitido.']);
    exit;
}

// Verificação de origem (opcional mas recomendado)
if (SECRET_TOKEN !== '') {
    $token = $_SERVER['HTTP_X_FORM_TOKEN'] ?? '';
    if ($token !== SECRET_TOKEN) {
        http_response_code(403);
        echo json_encode(['success' => false, 'error' => 'Token inválido.']);
        exit;
    }
}

// Lê o JSON do body
$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!$data) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Payload inválido.']);
    exit;
}

// ── Sanitização ──
function clean(string $val): string {
    return htmlspecialchars(strip_tags(trim($val)), ENT_QUOTES, 'UTF-8');
}

$nome        = clean($data['nome']        ?? '');
$email       = clean($data['email']       ?? '');
$telefone    = clean($data['telefone']    ?? '');
$cidade      = clean($data['cidade']      ?? 'Não informada');
$objetivo    = clean($data['objetivo']    ?? '');
$situacao    = clean($data['situacao']    ?? '');
$areas       = clean($data['areas']       ?? '');
$historico   = clean($data['historico']   ?? '');
$impacto     = clean($data['impacto']     ?? '');
$frustracoes = clean($data['frustracoes'] ?? '');
$proximo     = clean($data['proximo']     ?? '');

// ── Campos obrigatórios ──
if (!$nome || !$email || !$telefone) {
    http_response_code(422);
    echo json_encode(['success' => false, 'error' => 'Campos obrigatórios ausentes.']);
    exit;
}

// ── Valida e-mail ──
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'error' => 'E-mail inválido.']);
    exit;
}

// ── Monta a mensagem ──
$msg = "✦ *Novo questionário Eqlive* ✦

*Nome:* {$nome}
*E-mail:* {$email}
*Telefone:* {$telefone}
*Cidade:* {$cidade}

*1. Objetivo principal:*
{$objetivo}

*2. Situação atual:*
{$situacao}

*3. Áreas de interesse:*
{$areas}

*4. Histórico recente:*
{$historico}

*5. Impacto dos desafios:* {$impacto}/10

*6. Frustrações:*
{$frustracoes}

*7. Próximo passo desejado:*
{$proximo}";

$url = sprintf(
    'https://api.callmebot.com/whatsapp.php?phone=%s&text=%s&apikey=%s',
    urlencode(WA_PHONE),
    urlencode($msg),
    urlencode(WA_API_KEY)
);

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT        => 15,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_SSL_VERIFYPEER => true,
]);

$response  = curl_exec($ch);
$httpCode  = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

// ── Trata a resposta ──
if ($curlError) {
    error_log('[Eqlive] cURL error: ' . $curlError);
    http_response_code(502);
    echo json_encode(['success' => false, 'error' => 'Falha na conexão com a CallMeBot.']);
    exit;
}

if ($httpCode !== 200) {
    error_log('[Eqlive] CallMeBot HTTP ' . $httpCode . ' — ' . $response);
    http_response_code(502);
    echo json_encode(['success' => false, 'error' => 'CallMeBot retornou erro HTTP ' . $httpCode . '.']);
    exit;
}

// CallMeBot retorna "Message Queued" em caso de sucesso
if (stripos($response, 'Message Queued') === false && stripos($response, 'OK') === false) {
    error_log('[Eqlive] CallMeBot resposta inesperada: ' . $response);
    // Ainda considera sucesso (a mensagem pode ter sido enviada de qualquer forma)
}

echo json_encode(['success' => true]);
exit;
