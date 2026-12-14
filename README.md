# 课简 · 长江大学教务插件

[简体中文](README.md) · [繁體中文](README_zh-TW.md) · [English](README_EN.md)

把长江大学 EAMS 教务课表导入课简，并在插件主页查看学籍、成绩、培养计划、学分进度和考试信息。使用长江大学账号，按教务系统提示完成 ATrust 网关及统一身份认证。需要能访问学校教务系统的网络。

## 安装和导入课表

1. 在课简的插件市场搜索「长江大学」，或从 [Releases](https://github.com/cursimple/YangtzU_course_plugin/releases) 下载 ZIP 后在插件页导入。
2. 打开课表中的「从教务系统导课」，选择长江大学并登录。
3. 进入正确学期的课表页，核对课程、周次、节次与教室，再确认导入。页面有多个培养方案时，选择需要的课表并点击「上传课表」。自动导入一直等待时也可用此入口。

## 插件主页

打开已安装插件卡片上的「插件主页」。登录后可查询各栏目。自动查询未读全时，可在教务网页选择条件，再点「保存当前查询」。每个账号分别保存最后一次成功的结果及时间，重新打开时从本机读取。缓存加密保存，可在主页清除。兼容的课简版本会后台刷新已登录账号，退出主页时已经开始的查询会继续。登录失效时保留本机结果，重新登录后恢复查询。

「插件设置」含午间课和晚间课显示开关。开关适用于此插件导入且匹配长江大学八行节次格式的课表。关闭后隐藏空时段。有课时仍会显示。旧课表符合条件时可在插件设置中确认来源，直接使用开关。

## 1.0.42 界面截图

以下是 1.0.42 的插件主页和成绩查询实拍，使用演示数据。该版本将三语截图随插件包一起打包，断网时也可以查看更新日志的配图。

<img src="plugin-packages/yangtzeu-eams/assets/releases/zh-CN/home.webp" alt="插件主页" width="250">
<img src="plugin-packages/yangtzeu-eams/assets/releases/zh-CN/grades.webp" alt="成绩查询" width="250">

## 本地构建与测试

```sh
npm ci
npm test
npm run pack
```

在 `dist/` 中取得安装用 ZIP 和市场使用的 `manifest.json`。打包脚本把 `assets/releases/` 中的截图内嵌到插件主页，并重新计算校验值。Windows 可运行 `scripts/pack-plugin.ps1` 调用同一打包流程。

反馈登录或导入问题时请写明课简版本、插件版本和出问题的页面，并移除姓名、学号等个人信息。可在 [Issues](https://github.com/cursimple/YangtzU_course_plugin/issues) 提交反馈。项目采用 [MIT 许可证](LICENSE)。
