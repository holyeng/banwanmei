# 搬完没

**拷完照片和项目文件，再看看有没有漏。** 把原盘和备份目录各选一次，浏览器会读完文件，在本机按内容逐份核对。

[下载基础版 ZIP](https://github.com/holyeng/banwanmei/releases/latest/download/banwanmei-1.0.0.zip)　·　[查看本版说明](https://github.com/holyeng/banwanmei/releases/latest)

解压后用电脑上的 Chrome 或 Edge 打开 HTML。可以先断网，再点「试试样例」。无需安装、注册或授权写盘。页面只读取所选的文件，导出由你手动触发。

### 两块盘能同时接入吗？

能同时接入、只要一份差异报告，直接用上面的免费版即可。两块盘轮流才能接到电脑，或者想把漏拷的小文件一次带走，可以选[搬完没工具版 · ¥9.90](https://xiaostarfire.com/creators/banwanmei/products/banwanmei-offline/)。

| 功能 | 基础版 | 工具版 |
| --- | --- | --- |
| 双目录内容核对、改名和重复计数、CSV | 有 | 有 |
| 在不同电脑保存并交换文件清单 | — | 有 |
| 在 NAS 端用可选 Python 脚本生成清单 | — | 有 |
| 把缺少和同路径有变的原件分目录打成 ZIP | — | 有 |

补拷包每包最多 96 MiB 或 1,800 项，单个超限的大文件需另行拷贝。补拷前需要能读取原目录。工具不会自动覆盖备份。

![基础版的两个文件夹选择框](docs/home.png)

### 核对一次

1. 把原盘、移动硬盘或 NAS 共享目录接到电脑上。先暂停同步。用 A 选原始目录，用 B 选备份中相同层级的目录。
2. 点「开始核对」。浏览器的文件选择框可能使用“上传”字样，离线页面没有上传接口。
3. 查看漏拷和同路径有变的条目，按文件名搜索，或导出所有结果的 CSV。报告含相对路径和内容指纹，请留在可信的位置。
4. 目录发生变化后，重新选择一次再核对。请保留原件。

### 看懂结果

| 情况 | 显示 |
| --- | --- |
| 路径、字节数和 SHA-256 相同 | 完全相同 |
| 文件内容相同，路径不同 | 换了位置 |
| 同一个路径两边内容有差异，且都未在别处找到匹配 | 同路径有变 |
| 原件两份，目标只有一份且没有其他匹配 | 漏拷一份 |
| 目标中未被匹配的独有文件 | 目标多出 |
| 文件消失或读取失败 | 未核实 |

程序先配对同路径的相同内容，再在其他路径找相同内容。每个副本只用一次。内容相同的多个文件按路径排序分配，“换了位置”不能证明文件的改名历史。

![样例核对结果](docs/result.png)

### 适用范围

- 每侧上限 18 万个文件，机器可用内存会影响容量。按 2 MiB 分块读取，网络盘仍需读取实际内容，建议按年或项目分批核对。
- 只包含浏览器返回的文件。空目录、权限、时间戳和扩展属性不参与比较。系统或浏览器跳过的文件无法被发现。
- 区分大小写和 Unicode 编码。不会检查照片能否解码，也无法判断是不是选了同一块盘。不要凭这份报告删除原件。
- 反馈问题时请提供系统和浏览器版本、复现步骤。无需上传原始文件、完整清单或私人路径。

### 检查与使用

[离线页面](index.html)已包含所有依赖，可以直接查看。分开存放的[比较逻辑](src/core.js)和[测试](tests/core.test.cjs)便于检查。装有 Node.js 20 或更高版本时可执行 `node --test tests/core.test.cjs`。

基础版可免费下载用于个人或工作项目。第三方组件按各自的许可证分发，见页面底部「开源组件许可」。本仓库不包含工具版程序。

### English

Banwanmei compares two local or mounted folders by relative path, file size and full SHA-256. It accounts for duplicate copies individually and reports missing, moved, changed, extra and unreadable files. Unzip the [offline app](https://github.com/holyeng/banwanmei/releases/latest/download/banwanmei-1.0.0.zip) and open it in desktop Chrome or Edge. Chinese interface. Use A for the originals and B for the backup. The report only covers files provided by the browser. Keep the originals.
