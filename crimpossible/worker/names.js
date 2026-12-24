// Nickname filter, the same one Giffen uses.
// Checked on the name with spaces, digits-for-letters and repeated letters folded, so "F_u_u_c_k" or "sh1t" are caught too.
const BAD_PART = /fuck|fuk|shit|(?<!s)cunt|nig+(?:a|er|ga)|fag+ot|hitler|nazi|wank|twat|bitch|slut|whore|pus+y|bastard|retard|porn|penis|vagina|nonce|paedo|pedo|bel+end|tos+er|kike|tran+y|spastic|kkk|wh?ite ?power/;
const BAD_WORD = /^(?:dick|cock|cum|anal|sex|rape|tits?|boobs?|paki|coon|dyke|spaz|prick|arse|piss|knob|jizz|fanny|gays?|homos?|lesbos?|slags?|sket|thots?|hoes?|minger|mong|incel|kys|suicide|die|molest|milf|pikey|chinks?|gook|wog|yid|negro|gyppo|cocaine|heroin|snap(?:chat)?|insta(?:gram)?|whatsapp|discord|nudes?|sexy|horny|minge|stfu|terrorist)$/;
// More abuse, telling someone to harm themselves, and contact details (many players are under 18).
const BAD_PART2 = /cnut|fck|(?<!s)kil+(?:(?:yo)?u?rself|me$|you|al+)|suckmy|send ?nudes|bollocks|titties|selfharm|(?<!the)rapist|molester|groomer|onlyfans|hentai|blowjob|handjob|dildo|dickhead|arsehole|asshole|cocksuck|raghead|towelhead|gaschamber|holocaust|binladen/, SPACED = /^(?:kys|gay|slag|dick|cock|cum|rape|sex)$/;
function nicknameOk(name) {
  if (typeof name !== 'string' || !safeName.test(name)) return false;
  if (/\d{6}/.test(name.replace(/[ _-]/g, ''))) return false; // a phone number or a date of birth
  const lower = name.toLowerCase().replace(/[0134578]/g, c => ({0:'o',1:'i',3:'e',4:'a',5:'s',7:'t',8:'b'})[c]);
  const words = lower.split(/[ _-]+/).filter(Boolean), squashed = words.join('');
  if ([squashed, squashed.replace(/(.)\1+/g, '$1')].some(t => BAD_PART.test(t) || BAD_PART2.test(t))) return false;
  if (SPACED.test(squashed)) return false; // "k y s"
  return !words.some(w => BAD_WORD.test(w) || BAD_WORD.test(w.replace(/(.)\1+/g, '$1')));
}
