# Snake Retro — Windows 便携版

这是复古像素风格的贪吃蛇桌面游戏。此版本目标是生成**便携式单文件 EXE**：最终玩家只需下载并双击 EXE 即可游玩，不需要自行安装 Node.js、npm 或 Electron，也不需要单独安装游戏运行环境。

## 玩家如何使用
1. 下载构建产物 `Snake-Retro-Portable-1.0.0.exe`。
2. 双击运行。
3. 可将 EXE 放在桌面、U 盘或任意文件夹中；不需要安装向导。

首次运行时，Windows SmartScreen 可能对未签名的个人软件显示提示。这不代表需要额外运行环境；发布给公众时建议使用代码签名证书。

## 如何构建便携版 EXE

### 方案 A：在 Windows 上构建
构建者需要 Windows 10/11、Node.js LTS 和网络连接（仅构建时需要）：

```powershell
npm install
npm run dist:portable
```

生成文件位于 `dist\Snake-Retro-Portable-1.0.0.exe`。

最终 EXE 已包含 Electron 运行时和游戏文件。**最终玩家不需要 Node.js 或其他开发环境。**

### 方案 B：使用 GitHub Actions 云端构建
仓库内包含 `.github/workflows/build-windows.yml`：
1. 将整个项目文件夹上传到自己的 GitHub 仓库。
2. 打开仓库的 Actions 页面。
3. 选择 `Build Windows portable game`，点击 `Run workflow`。
4. 构建完成后，在运行记录底部的 Artifacts 下载 `Snake-Retro-Windows-x64`，解压即可得到便携 EXE。

## 游戏操作
- 方向键 / WASD：移动
- 空格：暂停 / 继续
- Enter：开始 / 继续
- 每个食物 +10 分，分数越高速度越快
- 撞墙或撞到自己时游戏结束

## 项目结构
- `main.js`：Electron 主进程与桌面窗口
- `preload.js`：隔离预加载脚本
- `index.html`：游戏界面
- `styles.css`：复古像素主题
- `renderer.js`：游戏逻辑
- `.github/workflows/build-windows.yml`：云端 Windows 构建工作流

## 说明
当前交付的是可构建便携 EXE 的项目源码和自动构建配置，并非已经编译好的 Windows 二进制文件。此运行环境没有完成 Windows 原生 EXE 编译。便携 EXE 生成后，最终玩家无需安装 Node.js、npm 或 Electron。
