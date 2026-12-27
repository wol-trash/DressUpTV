# 二次元换装小屋 Official (DressUpTV)

一款专为 Android TV 设计的轻量换装小游戏。纯遥控器 D-pad 操作，无需鼠标与触屏。

**[中文](README_CN.md)** · **[English](README.md)**

## 游戏截图

![换装小屋主界面](docs/screenshot.png)

以上为 1920×1080 Android TV（Android 9）实机截图。

## 功能特性

- 固定 1920×1080 舞台，等比缩放适配各类电视分辨率
- 6 大换装分类：发型 / 上衣 / 裙子 / 袜子 / 鞋子 / 配饰，共 96 套部件
- 配饰支持**多件叠加**：帽子、猫耳、眼罩可同时佩戴，再按一次确认键摘下
- 伪 3D 动效：呼吸起伏、定时眨眼、发丝与裙摆轻摆，切换焦点时各图层按远近产生视差（纯 CSS transform，无逐帧 JS）
- 每类部件支持 8 色预设 + 自定义十六进制颜色（内置遥控器虚拟键盘）
- 随机搭配、重置穿搭一键完成
- 中英双语界面（自动跟随系统语言，也可在设置中手动切换）
- 造型与颜色自动保存，下次打开自动恢复
- 基于 Capacitor 6 + WebView，原生遥控器按键桥接，返回键带防误触退出确认

## 操作说明

| 按键 | 作用 |
|---|---|
| 方向键（上下左右） | 移动焦点 |
| OK / 确认键 | 穿上选中款式 / 应用颜色 / 确认操作 |
| 返回键 | 逐层关闭弹窗；主界面按返回弹出退出确认，默认焦点在「取消」 |

设置入口：右上角齿轮。在款式网格首行最右格按 ↑ 或 → 可直接跳转到齿轮。

## 下载

从 GitHub Releases 下载最新 APK：
https://github.com/wol-trash/DressUpTV/releases/latest

v1.0.0 是首个公开发布的稳定版本。此前均为内部构建、从未发布，因此没有 v0.x 的下载。
v1.1.0 新增配饰叠加与伪 3D 动效，部件总数提升到 96 套。

## 设备兼容性

| 项 | 值 |
|---|---|
| 最低系统 | Android 5.1 (API 22)；已在 Android 9 (API 28) 电视实测 |
| ABI | armeabi-v7a（32 位） |
| 分辨率 | 1920×1080 基准，等比缩放 |
| 输入 | 遥控器 D-pad / OK / 返回 |
| 鼠标 | 不需要 |
| 包名 | `com.mytv.dressup.official` |

## 安装

### 交给 AI 代理安装

把下面这段提示词贴给有 ADB 权限的 AI：

```
帮我把这个 APK 装到电视上（ADB）：
1) adb connect <电视IP>:5555
2) adb devices 确认状态为 device
3) adb uninstall com.mytv.dressup.official（仅在签名冲突时需要）
4) adb install -r -t <APK 路径>
5) adb shell am start -n com.mytv.dressup.official/.MainActivity 启动，
   再用 adb shell ps -A | grep mytv.dressup 验证进程存活
每一步都贴出命令和原始输出，不要跳过。
安全红线：不执行 pm disable-user / pm uninstall 系统包。
```

### 手动命令

```powershell
adb connect <电视IP>:5555
adb devices                                  # 应显示 <电视IP>:5555   device

# 仅在报 INSTALL_FAILED_UPDATE_INCOMPATIBLE（签名不一致）时执行：
adb uninstall com.mytv.dressup.official

adb install -r -t DressUpTV_Official_v1.1.0_arm32.apk
adb shell am start -n com.mytv.dressup.official/.MainActivity
adb shell ps -A | grep mytv.dressup           # 能看到进程即为正常
```

### 常见错误速查

| 报错 | 原因 | 解决 |
|---|---|---|
| `cannot connect ... (10060)` | 电视无线调试未开 | 电视：设置 → 开发者选项 → 开启网络调试 |
| `device is offline` | 电视端未确认授权 | 在电视上点「允许 USB 调试」 |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | 与已装版本签名不一致 | 先卸载旧包再安装 |
| `INSTALL_FAILED_NO_MATCHING_ABIS` | APK 不是 32 位 | 使用 Releases 里的 arm32 包 |

## 构建

前置环境：

- Node.js 18+（实测 20.18.1）
- JDK 17
- Android SDK Platform 34 与 Build-Tools 34.0.0
- Gradle Wrapper 8.2.1（已随 `android/` 提供）

```powershell
npm ci                          # 安装 Capacitor 依赖
npx cap sync android            # 必须在工程根目录执行
cd android
.\gradlew.bat assembleDebug     # 产物：app/build/outputs/apk/debug/app-debug.apk
```

`assembleDebug` 产出的是调试签名包（`CN=Android Debug`），用于本地测试。Release 页的
正式 APK 由作者用同一份源码在本地构建，并使用本地签名证书，该证书**不随仓库分发**。
因此覆盖安装已装版本需要同一证书；换了证书必须先卸载旧包。

## 已知问题

- 冷启动需要初始化 WebView，首帧前可能有短暂黑屏/加载，未做定量测试。
- 目前只发布 armeabi-v7a 版本，没有单独的 64 位包。
- 按设计不支持鼠标与触摸，界面仅面向 D-pad。

## 第三方素材声明

所有人物部件、图标与音频素材均由本项目作者自制，与代码同受 BSD 3-Clause 许可证覆盖。

- 人物部件：`www/script.js` 中手写的内联 SVG（程序化绘制，无图片文件）
- 应用图标、TV 横幅、启动图：均由本应用的一张界面截图演化而来，作者本人制作
- 字体：仅使用系统字体（`Microsoft YaHei` / `PingFang SC` 回退），未打包字体文件
- 音频：无
- 应用内「关于」页的交流群二维码仅在本地构建时打入，**不随仓库分发**

## 反馈

https://github.com/wol-trash/DressUpTV/issues

## 许可证

本项目采用 BSD 3-Clause 许可证，详见 LICENSE。
BSD 3-Clause 允许商用与再分发，条件是保留版权声明与许可证文本。
