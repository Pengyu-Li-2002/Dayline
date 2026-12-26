// 打包完成后把使用说明复制到可执行文件旁边
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const outDir = path.join(root, 'dist', '日程计划-win32-x64');

if (!fs.existsSync(outDir)) {
  console.error('找不到输出目录：' + outDir + '，请先运行 npm run pack');
  process.exit(1);
}

fs.copyFileSync(path.join(root, '使用说明.txt'), path.join(outDir, '使用说明.txt'));
console.log('已复制 使用说明.txt 到 ' + outDir);