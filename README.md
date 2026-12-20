# 搬完没

[English · Copy Tally](#english)　·　[Download the free English edition](https://github.com/holyeng/banwanmei/releases/download/v1.0.0/Copy-Tally-Free-1.0.0.zip)

**原盘 6 个文件，备份 5 个，为什么漏拷了 2 份？** 样例里，移动硬盘上多了一份 `读我.txt`，却少了片头视频和一张照片的副本。搬完没在电脑上离线核对原盘和备份目录，按内容找出少拷的每一份。

[免费下载基础版 ZIP](https://github.com/holyeng/banwanmei/releases/latest/download/banwanmei-1.0.0.zip)　·　[查看样例结果](docs/result.png)　·　[查看版本说明](https://github.com/holyeng/banwanmei/releases/latest)

解压后用电脑上的 Chrome 或 Edge 打开 `搬完没-基础版.html`。先点「试试样例」，再点「开始核对」，不用选择自己的文件就能看到结果。无需安装或注册，可以断网使用。

### 两块盘能同时连接吗？

**能同时连接**　免费版就能逐份读取两个目录，按内容核对并导出 CSV。文件改了名、挪了位置，仍能匹配。原盘有两份内容相同的照片，备份只有一份，会单独列出漏拷的副本。

**只能轮流接入**　[搬完没工具版 · 一次性 ¥9.90](https://xiaostarfire.com/creators/banwanmei/products/banwanmei-offline/) 可以把第一块盘的文件清单留在电脑上，换盘后再核对。清单不含原文件，请保留原盘。

<details>
<summary>只有一个硬盘接口，怎么核对和补拷？</summary>

1. 接原盘，在 A 侧选择原始目录，点「保存本侧清单」。把清单存在电脑上，放在核对范围以外。
2. 安全卸载原盘，再接备份盘。点「清空」，A 侧导入刚保存的清单，B 侧选择备份目录，点「开始核对」。
3. 需要补拷时，再保存 B 侧清单。换回原盘后，A 侧选实际目录，B 侧导入备份清单，重新核对后点「生成补拷包」。
4. 先解压到空目录。「漏拷」和「原路径已占用」分开存放，逐项确认后再复制。目录有变动请重新生成清单。

</details>

| 功能 | 基础版 | 工具版 |
| --- | --- | --- |
| 双目录内容核对、改名和重复计数、CSV | 有 | 有 |
| 在不同电脑保存并交换文件清单 | — | 有 |
| 在 NAS 端用可选 Python 脚本生成清单 | — | 有 |
| 把缺少和同路径有变的原件分目录打成 ZIP | — | 有 |

补拷包每包最多 96 MiB 或 1,800 项，单个超限的大文件需另行拷贝。补拷前需要能读取原目录。工具不会自动覆盖备份。

[查看基础版的两个文件夹选择框](docs/home.png)

### 用自己的目录核对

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

**Copy Tally** is the English edition of 搬完没. Its sample has six original files and five backup files. Two are missing. The backup also contains an extra file, so a simple count hides the second gap.

[Download Copy Tally Free for desktop Chrome or Edge](https://github.com/holyeng/banwanmei/releases/download/v1.0.0/Copy-Tally-Free-1.0.0.zip) · [See the sample report](docs/sample-en.png)

1. Unzip the download and open `Copy-Tally-Free.html`. Click **Try sample**, then **Compare**. You can run it offline.
2. Choose **Missing**. You should see `Edits/Intro.mp4` and `Trips/Coast copy.jpg`. Open **Changed** to see why `Journal.txt` also needs review.
3. To check your own folders, select **Clear**, then choose the source folder on side A and the backup on side B. Select the same folder level on both sides. Export the CSV if you need a record.

**Both drives connected at once?** The free edition compares files by relative path, size and SHA-256. It accounts for identical copies individually, including files that moved or changed names.

**Only one port?** [Copy Tally Tools in English · one-time ¥9.90](https://xiaostarfire.com/creators/banwanmei/products/copy-tally-tools/?lang=en) can save a manifest on your computer before you switch drives. It can also collect missing and changed files into separate folders in a ZIP. Reconnect the source drive to create a ZIP. Extract it into an empty folder and inspect each file before copying.

Only files the browser can read are covered. Empty directories, permissions and timestamps are outside the comparison. Paths are case-sensitive. Stored manifests record an earlier scan and contain no file data. Keep your originals and protect reports that contain private paths. The English free edition is also [available as a single HTML file](en/index.html) for inspection.
