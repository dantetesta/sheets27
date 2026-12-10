/**
 * ====================================================================
 * CONFIGURAÇÃO DO CARDÁPIO SHEETS - V4.0.8 - 11/01/2026 - 20h34
 * ====================================================================
 * 
 * Este arquivo contém todas as configurações principais do sistema,
 * incluindo URLs das planilhas e textos traduzíveis.
 */
// ====================================================================
// URLs DAS PLANILHAS DO GOOGLE SHEETS
// ====================================================================
/**
 * Para alterar as planilhas utilizadas pelo cardápio, modifique as URLs abaixo.
 * Certifique-se de que as planilhas estejam publicadas e acessíveis publicamente.
 * 
 * Como obter a URL correta:
 * 1. Abra sua planilha no Google Sheets
 * 2. Vá em Arquivo > Publicar na web
 * 3. Selecione a aba específica que deseja publicar
 * 4. Escolha o formato CSV
 * 5. Copie a URL gerada
 */

//---LINKS DE DEMONSTRAÇÃO ABAIXO: TROQUE PELO SEUS LINKS

// URL of the spreadsheet with menu items (tab: Items)
const MENU_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTqCNa_sr3xKdNngIFpdD6GDhzWNsHAR05_iLRXqROTlBMNs9YHPcWxoOT5PMjcx7W1ieq8xaqUqEKX/pub?gid=1132427241&single=true&output=csv';

// URL of the spreadsheet with menu categories (tab: Categories)
const CATEGORIES_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTqCNa_sr3xKdNngIFpdD6GDhzWNsHAR05_iLRXqROTlBMNs9YHPcWxoOT5PMjcx7W1ieq8xaqUqEKX/pub?gid=271394769&single=true&output=csv';

// URL of the spreadsheet with general settings (tab: Config)
const CONFIG_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTqCNa_sr3xKdNngIFpdD6GDhzWNsHAR05_iLRXqROTlBMNs9YHPcWxoOT5PMjcx7W1ieq8xaqUqEKX/pub?gid=0&single=true&output=csv';

// URL of the spreadsheet with operating hours (tab: Hours)
const HOURS_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTqCNa_sr3xKdNngIFpdD6GDhzWNsHAR05_iLRXqROTlBMNs9YHPcWxoOT5PMjcx7W1ieq8xaqUqEKX/pub?gid=1842804489&single=true&output=csv';

// URL of the spreadsheet with neighborhoods and delivery fees (tab: Bairros) **OPCIONAL**
const NEIGHBORHOODS_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTqCNa_sr3xKdNngIFpdD6GDhzWNsHAR05_iLRXqROTlBMNs9YHPcWxoOT5PMjcx7W1ieq8xaqUqEKX/pub?gid=1634629476&single=true&output=csv';

// URL da planilha de cupons de desconto  **OPCIONAL**
const COUPONS_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTqCNa_sr3xKdNngIFpdD6GDhzWNsHAR05_iLRXqROTlBMNs9YHPcWxoOT5PMjcx7W1ieq8xaqUqEKX/pub?gid=1144201431&single=true&output=csv';








// ====================================================================
// CONFIGURAÇÃO DE TIMEZONE
// ====================================================================
/**
 * Configure o timezone do seu estabelecimento.
 * Este timezone será usado para validação de cupons e horários de funcionamento.
 * 
 * TIMEZONES BRASILEIROS DISPONÍVEIS:
 * 
 * 🇧🇷 FUSO HORÁRIO DE BRASÍLIA (UTC-3):
 * - 'America/Sao_Paulo'     → São Paulo, Rio de Janeiro, Minas Gerais, Bahia, 
 *                             Goiás, Distrito Federal, Paraná, Santa Catarina, 
 *                             Rio Grande do Sul, Espírito Santo, Sergipe, Alagoas, 
 *                             Pernambuco, Paraíba, Rio Grande do Norte, Piauí
 * - 'America/Fortaleza'     → Ceará, Maranhão (mesmo fuso de Brasília)
 * 
 * 🇧🇷 FUSO HORÁRIO DO AMAZONAS (UTC-4):
 * - 'America/Manaus'        → Amazonas (exceto alguns municípios), Roraima, 
 *                             Rondônia, Mato Grosso, Mato Grosso do Sul
 * 
 * 🇧🇷 FUSO HORÁRIO DO ACRE (UTC-5):
 * - 'America/Rio_Branco'    → Acre e alguns municípios do oeste do Amazonas
 * 
 * 🇧🇷 FUSO HORÁRIO DE FERNANDO DE NORONHA (UTC-2):
 * - 'America/Noronha'       → Fernando de Noronha e Atol das Rocas
 * 
 * ⚠️  IMPORTANTE: Use exatamente um dos valores acima (com aspas simples)
 * ⚠️  Não modifique a formatação, apenas o valor entre aspas
 */
const TIMEZONE = 'America/Sao_Paulo';

// ====================================================================
// CAPA PADRÃO DO CABEÇALHO (COMPATIBILIDADE)
// ====================================================================
// A capa é controlada por identidade_visual / banner_url na aba Config.
// Este valor só prevalece se a chave banner_url não existir na planilha.
// banner_url vazio usa apenas a cor da loja. Aceita arquivo local ou URL pública,
// inclusive links de compartilhamento do GitHub, Drive e Dropbox.
const HEADER_IMAGE_URL = 'capa-cafe-varanda.webp';

// Miniaturas da demonstração. Um novo ID na planilha continua usando o provedor configurado.
const MENU_PREVIEW_IDS = new Set([
    '1-5WH05H4PPqPPCXJyrd0cL84SLjS2J_D', '10qcTVG3ZUZ_gITRTTHYHtcn_vjddh-tU', '111iX6S6KlHstfr3psNfwpU9r_1h8d1rb',
    '11kViiHnVQ3-8v3xzr1cUI1h-H1wyWfh8', '15QYiSP8lqxB_KNJmyU_DtzciO5SQrlnN', '15iC5WHYu3Val3up4halbBN3BkrzQYZPH',
    '15oHu5hCQg-f-yZiKw-5G2-OGbBVcdD5C', '16aI_70HLnHEDmaRwq9boNkxOPxC8Ogmd', '16oFqLJlrrYJLmWHjz7ibrrSCVLjVtWIb',
    '1B2S_JSDoX4JTp6j_kfvpdOt3ofUfRKMY', '1DCRiVE8NI1xgxAlcTF_-ZpmsF2swqNVL', '1DYjdFWlLCd4HmESnBUTHTK_vBHVHNZZc',
    '1EVo9EN3AfubbKkAbmJVLLvQwwlLa8ZLK', '1FJ9j5EQCyiEfgLDkke5OV8QuBpkQf_db', '1H0utc-t1_5ds_fM4wohWOZTdhXZnAodr',
    '1HkcAP0u2sDE_LDq88a9BWPlQKVkfCVPJ', '1JaL9vKW9ofyW1wE4mUbVDUg0nri3bF1U', '1JrMeIAb0sum99yVOp-lSuwD4KLlxsBXE',
    '1Jz5ZoffP7PcXyf0u-T5QDRFg8LvBs00J', '1KqfqG1DaopImdDLzYYi7J2uDAH4vQGRN', '1LLNIfDhao8airUhd-_Yifz9UVLPrInGS',
    '1LRwIgKWXCLSA1ltthwcsMXIlFZfyqKC3', '1NKeZQ_90zXy1KyEjLySPCEM1otTqRSDH', '1ObkYR_ksnJhfVk9xW-2qhf4cR0rP5BbY',
    '1PNoT6HxOdWs3DUWwV26QEQyHhMln8Xol', '1QGRbh4OfpBniiA7Fhj60hm6SbrmNC9Hk', '1RohOL4mFoH0Jo2ZctYTiEtUpB6ptnyJe',
    '1S7h2P2o5IErBGP7ugV55lQ0Xwt_6ROu1', '1SCkLT7Eiw0UoBDRobBEs2u2LwccNAdpP', '1SnL-xXW9XFghU3vlnWRyNctW8wTtLprC',
    '1T5pV4efA_pnO4b5K3pG4IJNg6usE7r6P', '1TYBR4dqEvuKQvtL_U_uTRNJjoLTcdhSE', '1U-QkAAQHfwWe31O7gkcS1sAj91bwVUEV',
    '1U7ene9tlIusiei_y65pZyoupFf6xd2FV', '1URHQekU_V8RcEcRng4zAWdv4mg2WmSPq', '1V1zQ9LUi5JCqB-67fYe32G0XS7n2eIO5',
    '1VaymZbgBsNiuqcE9XdXx28zIOy8Tovzf', '1W53HO4YSzb8nWhw7NsBwBcrooL72blui', '1XoK-6iYQi9voM2WNV1iRgQ9_yb2PtAqh',
    '1Y4fsusQ7mos3C7C4T7AJ-Wjd2iKGJz-x', '1YmmNG9Yio9157O7JDL2No_Ag9n2jWfVi', '1YuIrDu6PUg5R1BZ7g34nKGi2H_HacJF6',
    '1ZW6tbh65keedSmemkxPI0HRdpwskW5y9', '1aaE-WIJ9we6F2-DRUDO9CstO8rfcdHM_', '1atNBx8wlJl02ktNveWv8u9DwZupNpc8T',
    '1bufgCcLzYlBdRlOoUSd0PD1KuBzVpWtx', '1d5lyHYx78AVpKpfn5U3T6d3cpitfUXt7', '1dHBdlr6hObz9fwvwKrZIeFRI_j1lQN8N',
    '1e1MPHcyVDrHc7eiMEWM7V9GEYO8BxLe0', '1eDZd6t_1aG0Rw43OIpXPe64ZegdosgZw', '1eJkT1wW9u8NNUV1NtKDZ1vElzaq8yOjf',
    '1fT8z3IfVYqlNa86DhaQ3ERna2B4XptXo', '1fg6k6Ztc95t9ab7LK4BBylpcLC8-fTBb', '1fjH6oNfESZA0417EBh8UyBF42_uZoz7Q',
    '1gAK2aPFBxxe7tJuPYno4i-sxH7q9qsi_', '1gIIjjLzzwKK9eNofZ40SSSsF-vT11VEd', '1gyr1cYX-hlNF602rTHka0Kfw0h8Y5O0D',
    '1h49GBHgGYGf2feh4ydNZq6sruOvgEgNi', '1hkHOvF0mr_9zkhNZM3cAtx4UXDBQiBuY', '1i5xNhUa6vHo58XiIDzs-MUfueypZAnV_',
    '1iTqhNIBNZ9qYlmvFKLiIoDPXIsdYzKIp', '1iaEn4YlB82ZQwT1o6RWy9BesY8PGg_B5', '1j2Ytbze4ipvlSA6CgxVmaZNAyhWkT7Vs',
    '1j3AEMSe3h5S-hKznEERY1-eNjBcrO1tG', '1jTcx9reImH4YeiRdd0A9rvmS3oNxpaN7', '1lzIlZAJ0kvUh9_sKyg9w93rD7ZVsqC1S',
    '1mSMMrbe1vxwTx-dMq5apDTsH-5-QGJys', '1myTGSMEwGEZAnMx34UBozqSOCulskc4n', '1nCg-lSgyTC2BI6P9jdNa-nQwDXyFLy9-',
    '1nrv51fZ8n6veh8cIosIGd02_9Obfc3Kl', '1oT4R56rZ9jRD3VJ69HujNTyNBgyK-NV4', '1og7-mu84crImI5HhDjHW2sRmsvc7rQDX',
    '1qBCeXRPhtAs43RuHBBGeMZL1G6vWDPcy', '1qL56EwF95NDxvoAS5Znifx86lThJXbDV', '1r2Mk7qrd5euUw8lK8gxcXU_Xy90NX6PO',
    '1sEworBImEPwIxPCMwBrLr9Pji91JY95y', '1uaB6MHW35CZhfWK389j-6GMbR1tJnZE_', '1vHdf66cha6X56e3LoHoHWoMsbMe7j57u',
    '1vNH1s3aQoURjeaf2FTQ3Hiao_fuUIFJp', '1vYm7WP_1F1qnWTp_dtx--FHmwenpdxUW', '1v__4DsAdFcFJJ4mk8G1TZKQVrsBrIyKn',
    '1wArklIIcoGJHg42vm4d1TxqjO_2htOi3', '1wRsucbx7jEh4Oxipx5UbD-qE5nsgAsoQ', '1xKv-atz02wzMKo29B2TFhgwHMYQxA7MY',
    '1xfDmf6bMIN4M2YFGDPE5febEJ5_G0SLm', '1zc884UvKZawKko_PTVmK7JTR8Kuxcqlc',
]);

function getHostedDrivePreview(src) {
    const match = /^https:\/\/lh3\.googleusercontent\.com\/d\/([\w-]+)(?:=w\d+(?:-rj-l\d{1,3})?)?$/.exec(src);
    return match && MENU_PREVIEW_IDS.has(match[1]) ? 'imagens-cardapio/' + match[1] + '.webp' : '';
}


// ====================================================================
// CONFIGURAÇÃO DO PRELOADER
// ====================================================================
/**
 * 🎨 PERSONALIZAÇÃO DO PRELOADER
 * 
 * Configure a aparência do preloader que aparece durante o carregamento.
 * 
 * PRELOADER_LOGO_URL:
 * - URL do logotipo a ser exibido no preloader
 * - Tamanho recomendado: máximo 150x150 pixels
 * - Formatos suportados: PNG, JPG, SVG
 * - Deixe vazio ('') para não exibir logo
 * 
 * 📁 SUPORTE A SERVIÇOS DE NUVEM:
 * 
 * 📊 GOOGLE DRIVE:
 * - URL direta: https://drive.google.com/thumbnail?id=SEU_FILE_ID&sz=w300
 * - URL de compartilhamento: https://drive.google.com/file/d/SEU_FILE_ID/view
 * - Ambos os formatos são automaticamente processados
 * 
 * 📊 DROPBOX:
 * - Substitua ?dl=0 por ?raw=1 na URL de compartilhamento
 * - Exemplo: https://dropbox.com/s/abc123/logo.png?raw=1
 * - URLs são automaticamente processadas
 * 
 * 📊 URLs EXTERNAS:
 * - Qualquer URL pública de imagem funciona
 * - Certifique-se de que a imagem seja acessível publicamente
 * 
 * Exemplos:
 * const PRELOADER_LOGO_URL = 'https://meusite.com/logo.png';
 * const PRELOADER_LOGO_URL = 'https://drive.google.com/file/d/1ABC.../view';
 * const PRELOADER_LOGO_URL = 'https://dropbox.com/s/abc/logo.png?dl=0';
 * const PRELOADER_LOGO_URL = ''; // Sem logo
 */
const PRELOADER_LOGO_URL = 'https://lh3.googleusercontent.com/d/1d5lyHYx78AVpKpfn5U3T6d3cpitfUXt7=w220'; // Logo inicial. A aba Config fornece a marca atual da loja.

/**
 * COR DO PRELOADER:
 * - Cor principal usada na barra de progresso e efeitos do preloader
 * - Use formato hexadecimal (#000000) ou nome da cor (red, blue, etc.)
 * - Padrão:#e74c3c (vermelho elegante)
 * 
 * Exemplos:
 * const PRELOADER_COLOR = '#3498db'; // Azul
 * const PRELOADER_COLOR = '#2ecc71'; // Verde
 * const PRELOADER_COLOR = '#9b59b6'; // Roxo 
 */
const PRELOADER_COLOR = '#b56a19'; // Cor principal do preloader




// ====================================================================
// CONFIGURAÇÃO DO SISTEMA DE TRADUÇÃO
// ====================================================================
/**
 * 🌐 SISTEMA DE TRADUÇÃO AUTOMÁTICA
 * 
 * Configure se o sistema de tradução deve estar ativo e quais idiomas
 * estarão disponíveis para os usuários.
 * 
 * TRADUCAO: true/false - Habilita ou desabilita o sistema de tradução
 * LANGS: Array com códigos dos idiomas disponíveis
 *        - O primeiro idioma da lista será o idioma padrão inicial
 *        - Códigos suportados: pt-br, pt, en, es, fr, it, de, ru, ja, ko, zh, ar
 * 
 * Exemplos de configuração:
 * 
 * 🌍 IDIOMAS:
 * - TRADUCAO: true, LANGS: ['pt', 'en', 'es'] → Português PT padrão
 * - LANGS: ['pt-br', 'en', 'es', 'fr'] → Português BR padrão
 * - LANGS: ['en', 'pt', 'es', 'fr'] → Inglês padrão
 * - TRADUCAO: false → Sistema desabilitado
 * 
 * 🌎 BANDEIRAS:
 * - BANDEIRAS: {"es": "spain"} → Espanhol com bandeira da Espanha 🇪🇸
 * - BANDEIRAS: {"es": "mexico"} → Espanhol com bandeira do México 🇲🇽
 * - BANDEIRAS: {"fr": "quebec"} → Francês com bandeira do Quebec 🇨🇦
 * - BANDEIRAS: {"en": "uk"} → Inglês com bandeira do Reino Unido 🇬🇧
 */

// Habilitar/Desabilitar sistema de tradução
const TRADUCAO = true;

// Idiomas disponíveis (primeiro da lista = idioma padrão)
const LANGS = ['pt', 'en', 'es', 'fr'];

// Mapeamento de bandeiras (opcional - se não definido, usa bandeira padrão)
const BANDEIRAS = {   
    "pt": "brazil",      // 🇧🇷 Português → Brasil
    "en": "usa",         // 🇺🇸 Inglês → EUA
    "es": "",       // 🇪🇸 Espanhol → Espanha
    "fr": ""       // 🇫🇷 Francês → França
}





// ====================================================================
// CONFIGURAÇÃO DE DEBUG E LOGS
// ====================================================================
/**
 * 🐛 SISTEMA DE DEBUG CONDICIONAL
 * 
 * Controla se os console.log devem ser exibidos ou não.
 * 
 * 🟢 DESENVOLVIMENTO (true):
 * - Todos os logs são exibidos
 * - Facilita debug e desenvolvimento
 * - Pode impactar performance
 * 
 * 🔴 PRODUÇÃO (false):
 * - Logs são desabilitados
 * - Performance otimizada
 * - Experiência do usuário melhorada
 * 
 * ⚠️ IMPORTANTE: Defina como 'false' antes de publicar em produção!
 */
const DEBUG_MODE = false; // Mude para 'false' em produção

/**
 * 🎯 NÍVEIS DE LOG DISPONÍVEIS:
 * 
 * - 'error'   → Apenas erros críticos
 * - 'warn'    → Erros + avisos importantes  
 * - 'info'    → Erros + avisos + informações gerais
 * - 'debug'   → Todos os logs (desenvolvimento)
 * 
 * Recomendações:
 * - Desenvolvimento: 'debug'
 * - Teste: 'info' 
 * - Produção: 'error'
 */
const LOG_LEVEL = 'debug'; // Ajuste conforme necessário

/**
 * 🚀 FUNÇÕES DE LOG OTIMIZADAS
 * 
 * Use estas funções em vez de console.log direto:
 * - debugLog()  → Para logs de desenvolvimento
 * - infoLog()   → Para informações importantes
 * - warnLog()   → Para avisos
 * - errorLog()  → Para erros (sempre exibidos)
 */

// Função para verificar se deve logar baseado no nível
function shouldLog(level) {
    if (!DEBUG_MODE) return level === 'error';
    
    const levels = { error: 0, warn: 1, info: 2, debug: 3 };
    return levels[level] <= levels[LOG_LEVEL];
}

// Funções de log otimizadas
function debugLog(...args) {
    if (shouldLog('debug')) console.log('🐛', ...args);
}

function infoLog(...args) {
    if (shouldLog('info')) console.log('ℹ️', ...args);
}

function warnLog(...args) {
    if (shouldLog('warn')) console.warn('⚠️', ...args);
}

function errorLog(...args) {
    if (shouldLog('error')) console.error('❌', ...args);
}

// Função para logs de performance
function perfLog(label, fn) {
    if (!shouldLog('debug')) return fn();
    
    console.time(label);
    const result = fn();
    console.timeEnd(label);
    return result;
}

// Função para logs de grupos (para organizar logs relacionados)
function groupLog(label, fn) {
    if (!shouldLog('debug')) return fn();
    
    console.group(label);
    const result = fn();
    console.groupEnd();
    return result;
}

