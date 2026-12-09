<div align="center">

# DSH 工作台

**把 DeepSeek Harness 变成一个能同时推进多个项目的工作台**

每个项目有自己的 AI 项目经理，一个全局会话统筹全部；记忆写在文件里，换会话、换电脑都能接着干。

`版本 1.1.2` · `DeepSeek Harness >=0.2.2-rc.3 <0.3.0` · `Windows 桌面版` · [English](#english)

![首页](docs/images/home.jpg)

</div>

> **免费使用**，个人和公司都可以。本仓库发布可以直接安装的插件。

## 能做什么

### 一个项目一个项目经理
- 每个项目有自己的对话，AI 在里面只管这个项目，开场自动读交接和待办，不用每次重新交代背景。
- 项目记忆写在 `.workbench/项目信息.md`：最上面的 **§0 当前交接** 写着做到哪、下一步、卡在哪，下面是待办清单。会话换了、电脑换了，靠它接着干。
- 项目大了可以分**岗位**（如"文案""数据"），在消息里写 `@岗位名`，项目经理交给岗位去做，做完汇总给你。

### 一个全局会话统筹全部
- 首页右边的全局会话看得到所有项目的进度："现在哪些项目卡住了""这周进展怎么样"。
- **派单**："派给 S02：出本周周报"，立刻唤醒那个项目去做，做完回执。**通知**：不打扰对方，等它下次干活时带上。
- 防空转：同一件事来回最多 3 条，每天跨项目条数有上限，电脑负载过高或余额用完时自动停止派活。

### 项目放进来很省事
- **新建**：填名称和一句话职责，点"让项目经理补全"，AI 起草背景、待办、规则，你确认后写进项目。
- **导入**：代码仓库、普通文件夹、只建索引不复制，三种都行；老文件夹原地不动。导入前先检查一遍，不花 token。
- 在别的电脑用过工作台的项目，导入后直接接上原来的记忆和待办。

### 每天看一眼就够
- **首页**：一句话总结、"等你拍板"、各项目最近动态和近 3 个月的推进条数。
- **系统通知**：会话等你确认、问你问题、跑完或出错时，窗口不在前台也会弹通知。
- **费用与用量**：按每次回复的 token 和 DeepSeek 单价算出工作台和各项目花了多少钱，区分模型、缓存命中和高峰时段，并对照账号实际扣费。
- **体检**：每周自动检查磁盘、备份、规则文件、MCP 与插件等，√ 通过、Δ 提醒、✗ 必须处理。
- **备份**：每天有变化时自动备份，重要操作前可以一键手动备份。

### 两套界面风格

| 深蓝 · 项目页 | 指挥舱 · 首页 |
| --- | --- |
| ![深蓝风格项目页](docs/images/project.jpg) | ![指挥舱风格首页](docs/images/home-hud.jpg) |

还有：一键同步到 git 仓库（发现密钥、超大文件或冲突会停下说明）、工作台整体迁移到别的盘、导出诊断包（自动遮掉密钥）、新手引导。

## 安装

需要：Windows，[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 桌面版 >=0.2.2-rc.3 <0.3.0，DeepSeek API Key，能连上 GitHub。

### 方式一：一键安装（推荐）

1. 到 [Releases](../../releases/latest) 下载 `dsh-workbench-installer-<版本>.zip`。
2. 解压，进入 `DSH工作台一键安装` 文件夹，双击 **一键安装.cmd**。没装桌面版的会自动下载安装。
3. 打开桌面版，默认就进"工作台"首页，跟着页面上的引导走。

一键安装会顺便打开下面方式二里的插件索引，以后可以在应用里更新。连不上 GitHub 时先用安装包里的文件装，能连上以后再双击一次即可。

### 方式二：在应用里从插件索引安装

已经装好桌面版的，不用下载安装包：

1. 桌面版左侧点"插件"，在"实验性插件"（或"更多"）里打开 **自定义插件索引**。
2. 插件页多出"发现"标签，点进去，点 **添加索引源**，填入：

   ```
   https://jiuyou-hub.github.io/dsh-workbench-plugin/index.json
   ```

3. 在列表里找到"DSH 工作台"，点 **安装**，装好后点 **立即启用**。左侧马上出现"工作台"，不用重启。

这种方式不会问工作台放在哪里（默认是 `文档\DSH工作台`，以后可以在工作台"设置"里迁移），也不会顺带安装 Git（导入 git 项目和同步要用）。

### 以后更新

有新版本时，桌面版"插件 → 发现"里会显示 **更新**，点一下就行，工作台里的项目和记录不动。

1.1.1 及以前的安装包装的不能在应用里更新，用 1.1.2 或更新的安装包再装一次就能更新了。

## 数据和隐私

- 项目、记忆、记录都在你自己电脑的工作台目录里，插件不上传任何内容。
- 插件只会访问 DeepSeek 官方接口查询余额；同步到仓库时只推送到你自己配置的 git 仓库。
- git 访问令牌存在本机 dsh 目录，不进工作台、不进仓库；诊断包里的密钥会自动遮掉。

## 许可

免费使用，个人和公司都可以；请勿转发或再发布，详见 [LICENSE.md](LICENSE.md)。随附字体 Chakra Petch、Share Tech Mono 的许可证在 `assets/fonts/`。

## 反馈

问题和建议欢迎在 [Issues](../../issues) 里提，附上"设置 → 诊断 → 导出诊断包"生成的文件会更快定位。暂不接受代码贡献。

---

<a id="english"></a>

## English

**DSH Workbench turns DeepSeek Harness into a workbench for running several projects at once.** Each project gets its own AI project manager; one global conversation coordinates them all. Memory lives in files, so work carries on across conversations and computers.

> **Free to use** for individuals and companies. This repository publishes the installable plugin.

**Features**
- **A project manager per project**: each project has its own conversation that reads the project's handoff and to-dos at the start. Large projects can be split into roles addressed with `@role`.
- **One global conversation**: sees every project's progress, dispatches work to projects and collects their reports. Loop guards cap back-and-forth and daily cross-project messages, and pause dispatch when the machine is overloaded or the balance runs out.
- **Easy onboarding**: create a project and let the AI draft its background and rules, or import a git repository or a plain folder; the original folder is left untouched.
- **A daily glance**: summary, decisions waiting for you, recent activity, system notifications, cost per project priced from tokens and the DeepSeek price table, weekly health checks and daily backups.
- **Two visual styles**, git sync with secret and large-file checks, moving the whole workbench to another drive, a redacted diagnostics bundle, and guided tours.

**Install** (Windows, DeepSeek Harness desktop >=0.2.2-rc.3 <0.3.0, access to GitHub):

- **One-click installer (recommended)**: download `dsh-workbench-installer-<version>.zip` from [Releases](../../releases/latest), unzip it, and double-click `一键安装.cmd` in the `DSH工作台一键安装` folder. It also turns on the plugin index below, so the plugin can be updated in the app.
- **From the plugin index in the app**: open Plugins, turn on **Custom plugin indexes** under Experimental plugins (or More), open the new Discover tab, choose **Add index source** and enter

  ```
  https://jiuyou-hub.github.io/dsh-workbench-plugin/index.json
  ```

  then click **Install** on "DSH Workbench" and **Enable now** when it finishes. The workbench appears in the sidebar right away, without a restart. This method keeps the default folder `Documents\DSH工作台` (you can move it later in the workbench settings) and does not install Git, which importing git projects and syncing need.

**Updates**: new versions show an **Update** button under Plugins → Discover. Copies installed by 1.1.1 or earlier installers cannot update in the app; run a 1.1.2 or later installer once to switch.

**Privacy**: everything stays in the workbench folder on your computer. The plugin only calls the official DeepSeek API to read the balance, and pushes only to git repositories you configure.

**License**: free to use for individuals and companies; please do not redistribute or republish it. See [LICENSE.md](LICENSE.md). The bundled fonts' licenses are in `assets/fonts/`.

**Feedback**: questions and suggestions are welcome as [issues](../../issues); attaching the diagnostics bundle (Settings → 诊断 → 导出诊断包) helps. Code contributions are not accepted for now.
