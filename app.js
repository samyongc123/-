/* ====== 唯一标识 ====== */
function getUserKey() {
  // 用随机字符串作为“匿名用户ID”，存在 localStorage 里
  let key = localStorage.getItem('userKey');
  if (!key) {
    key = 'user_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('userKey', key);
  }
  return key;
}

const userKey = getUserKey();
const storageKey = 'editor_' + userKey;
const editor = document.getElementById('editor');
const status = document.getElementById('status');
const newBtn = document.getElementById('newBtn');
const downloadBtn = document.getElementById('downloadBtn');

/* ====== 读写 ====== */
function load() {
  editor.value = localStorage.getItem(storageKey) || '';
  flashStatus('已加载');
}

function save() {
  localStorage.setItem(storageKey, editor.value);
  flashStatus('已保存');
}

function flashStatus(msg) {
  status.textContent = msg;
  setTimeout(() => status.textContent = '就绪', 1500);
}

/* ====== 事件 ====== */
editor.addEventListener('input', save);

newBtn.addEventListener('click', () => {
  if (confirm('确定新建？当前内容会被清空。')) {
    editor.value = '';
    localStorage.removeItem(storageKey);
    flashStatus('已新建');
  }
});

downloadBtn.addEventListener('click', () => {
  const blob = new Blob([editor.value], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '心得.txt';
  a.click();
  URL.revokeObjectURL(url);
});

/* ====== 初始化 ====== */
load();