# 二次元换装小屋 Official (DressUpTV)

一款专为 Android TV 设计的二次元换装小游戏。纯遥控器 D-pad 操作，无需鼠标与触屏，打开即玩。

## 简介

- 固定 1920×1080 舞台，等比缩放适配各类电视屏幕
- 6 大换装分类：发型 / 上衣 / 裙子 / 袜子 / 鞋子 / 配饰，共 67 套部件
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
| 返回键 | 逐层关闭弹窗；主界面按返回弹出退出确认（默认焦点在「取消」，防误触） |

设置入口：右上角齿轮（款式网格首行最右格按 ↑ 或 → 可直接跳转到齿轮）。

## 构建

```powershell
npx cap sync android          # 必须在工程根目录执行
cd android
.\gradlew.bat assembleDebug   # 需 JDK 17 + Android SDK
```

产物：`android/app/build/outputs/apk/debug/app-debug.apk`（仅 armeabi-v7a，适配 32 位电视）。

## 安装

```powershell
adb connect <电视IP>:5555
adb install -t DressUpTV_Official_v1.0.0_arm32.apk
```

正式版包名为 `com.mytv.dressup.official`，与旧测试版 `com.mytv.dressup` 共存、互不影响。

## 联系作者

- GitHub: wol-trash
- Bilibili: AAA missiles批发
- QQ 群: 1125893496

## 许可证

仅供学习交流使用。
