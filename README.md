# GitHub 链接强制新标签

一个只有 20 多行的用户脚本，解决 GitHub 上一个很烦人的体验问题：**点任何链接都会在原来那个页面里刷新，想看回刚才的页面只能回退。**

装上之后，GitHub 站内所有链接默认在**新标签页**打开，当前页面不动，看完随时关掉。

## 为什么会有这个问题

GitHub 用的是 Turbo（pushState）式的前端导航：点链接时用 JS 把页面内容整体替换掉，不重新加载整页。URL 会变、历史记录也会写，但页面永远是"这一页"。想同时看两个页面，只能靠手动 Ctrl + 点击。

这个脚本做的事情很简单：**在点击事件的捕获阶段判断链接是不是站内的，是的话阻止默认导航，改为 `window.open` 开新标签。**

## 安装

1. 先给浏览器装用户脚本管理器：[Tampermonkey / 篡改猴](https://www.tampermonkey.net/)
2. 点击下面的链接安装本脚本：

   - 直连（海外网络）：`https://raw.githubusercontent.com/rongluozhi/github-open-in-new-tab/main/github-force-new-tab.user.js`
   - 国内推荐（CDN 镜像）：`https://cdn.jsdelivr.net/gh/rongluozhi/github-open-in-new-tab@main/github-force-new-tab.user.js`

3. 打开 GitHub 任意页面，刷新一次（F5）即可生效

> 新版 Chrome / Edge 上，Tampermonkey 是 MV3 扩展，需要额外放行一次用户脚本：扩展管理页 → 篡改猴 → 详情 → 打开「允许用户脚本」（有的版本叫「开发人员模式」）。

## 行为细节

| 情况 | 表现 |
|---|---|
| 普通左键点击站内链接 | 新标签打开，当前页保留 |
| Ctrl / Cmd + 点击 | 交给浏览器，行为不变 |
| 中键、Shift + 点击 | 交给浏览器，行为不变 |
| 站外链接 | 不干预 |
| Release 下载、`download` 属性链接 | 不干预 |
| Star / Follow / Delete 等改状态的按钮 | 不干预，仍在当前页执行 |

## 已知限制

- 依赖 GitHub 现有的 DOM 结构，GitHub 大改版后可能需要更新选择器
- 短时间内连续点很多链接，可能被浏览器当作弹窗拦截，重新点一次即可
- 只对 `github.com` 生效，不处理你访问的其他网站

## 卸载

Tampermonkey 的「已安装脚本」里禁用或删除即可，不需要在 GitHub 做任何操作。

## 许可

MIT
