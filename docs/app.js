const REPO = 'https://github.com/efebabupcdebabu-design/cai';
const WINDOWS_URL = REPO + '/releases/latest/download/CAI.exe';
const MOBILE_URL = REPO + '/releases/latest/download/CAIMobile.exe';

const $ = (id) => document.getElementById(id);

$('download').addEventListener('click', () => {
  window.location.href = WINDOWS_URL;
});
$('downloadRepo').addEventListener('click', () => {
  window.location.href = WINDOWS_URL;
});
$('downloadMobile').addEventListener('click', () => {
  window.location.href = MOBILE_URL;
});
