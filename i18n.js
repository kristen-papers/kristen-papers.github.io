// Interface text in Chinese and English. The Chinese text is the key; anything without an entry is shown as it is.
// Stored values such as '写作中' never change with the language, only what is shown for them.
const s = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const EN = {
  '学术会议投稿工作台': 'Paper submission desk',
  // navigation and connecting
  '总览': 'Overview', '投稿评分': 'Scoring', '论文看板': 'Board', '时间线': 'Timeline', '论文库': 'Papers', '资源中心': 'Toolkit',
  '正在读取数据……': 'Loading your data…',
  '先连接你的数据': 'Connect your data first',
  '你的投稿数据存在 GitHub 的私有仓库 submission-tracker 里，这个网页本身没有任何数据。每台设备第一次打开时，要粘贴一个你自己生成的访问密码。': 'Your submission data is in a private GitHub repository called submission-tracker. This page holds no data itself. The first time you open it on a device, paste an access token that you generate.',
  '打开 GitHub 的生成页面': 'Open the token page on GitHub',
  '，名称、有效期和权限已经填好。': '. The name, expiration and permission are already filled in.',
  '在 Repository access 里选 Only select repositories，再选': 'Under Repository access, choose Only select repositories, then pick',
  '，只选这一个。': ' and nothing else.',
  '点最下面的 Generate token，复制生成的那串字，粘贴到这里。': 'Click Generate token at the bottom, copy the token and paste it here.',
  '访问密码': 'Access token', '连接': 'Connect',
  '访问密码只存在这个浏览器里。不要在公用电脑上连接。': 'The token stays in this browser only. Do not connect on a shared computer.',
  '请先粘贴访问密码。': 'Paste the access token first.',
  '访问密码不对，或者已经过期。请生成一个新的。': 'The access token is wrong or has expired. Generate a new one.',
  '这个访问密码打不开数据仓库。生成时要选中 submission-tracker 这个仓库。': 'This token cannot open the data repository. Select the submission-tracker repository when you generate it.',
  '这个访问密码只能看，不能保存。生成时 Contents 要选 Read and write。': 'This token can read but not save. Set Contents to Read and write when you generate it.',
  '连不上 GitHub，请检查网络后再试。': 'Cannot reach GitHub. Check your connection and try again.',
  'GitHub 请求太多，请过几分钟再试。': 'Too many requests to GitHub. Try again in a few minutes.',
  '数据文件 data.json 的格式坏了。可以在 GitHub 上恢复到上一个版本。': 'The data file data.json is damaged. You can restore an earlier version on GitHub.',
  '别的设备刚刚也在保存，请再试一次。': 'Another device was saving at the same time. Try again.',
  'GitHub 暂时出错，请稍后再试。': 'GitHub has a temporary problem. Try again later.',
  '重试': 'Try again',
  '这个浏览器不让保存访问密码，下次要重新粘贴': 'This browser will not store the token, so you will need to paste it again next time',
  '还在保存，请等几秒再断开': 'Still saving. Wait a few seconds before you disconnect',
  '断开这台设备': 'Disconnect this device',
  '改动会保存到你的私有仓库，每次保存都能在': 'Changes are saved to your private repository. You can get any earlier version back from the ',
  '修改记录': 'change history', '里找回。': '.',
  '还没有投稿。点「添加投稿目标」开始。': 'No submissions yet. Choose “Add target” to start.',
  // saving
  '撤销': 'Undo', '已撤销': 'Undone', '已保存': 'Saved', '已保存权重': 'Weights saved', '已复制': 'Copied', '已删除': 'Deleted',
  '现在不能保存，请稍后再试': 'Cannot save right now. Try again later',
  '没有保存。': 'Not saved. ', '没有保存成功，内容还在，请重试。': 'Not saved. Your text is still here, so try again.',
  '没有删除成功，请重试。': 'Not deleted. Try again.', '已删除投稿和它的日期': 'Submission and its dates deleted',
  '没有复制成功，请手动选中文字': 'Could not copy. Select the text by hand',
  // overview
  '今天的重点': 'Today’s focus', '7 天内截止': 'Due within 7 days', '正在准备': 'In preparation', '等待审稿': 'Under review', '已录用': 'Accepted',
  '写下下一步': 'Write down the next step', '没有截止日期': 'No deadline',
  '{d}截止，{r}': 'Due {d}, {r}', '。按倒推计划，现在该：{t}': '. By the back plan, now: {t}',
  '把投稿标为 P1 或 P2，这里就会显示最该做的三件事。': 'Mark submissions as P1 or P2 and the three most pressing ones appear here.',
  '{n} 天': p => s(p.n, 'day'), '今天': 'Today', '明天': 'tomorrow', '还有 {n} 天': p => `in ${s(p.n, 'day')}`, '已过 {n} 天': p => `${s(p.n, 'day')} ago`,
  '就是今天': 'today',
  '上个月': 'Previous month', '下个月': 'Next month', '只看截止日': 'Deadlines only',
  '截止日': 'Deadline', '估计或暂定': 'Estimated or tentative', '个人截止': 'My deadline', '等结果': 'Results', '会议等': 'Conference and other',
  '{n} 个截止': p => s(p.n, 'deadline'), '无截止': 'None', '{d}，{n} 项': p => `${p.d}, ${s(p.n, 'item')}`,
  '接下来的截止日': 'Coming deadlines', '{d}（{w}）': '{w}, {d}', '这天没有安排。': 'Nothing on this day.', '还没有截止日期。': 'No deadlines yet.',
  '＋ 添加日期': '＋ Add date', '＋ 在 {d} 添加': '＋ Add on {d}', '没写时区的截止，建议提前一天交。': 'If a deadline has no time zone, submit a day early.',
  '个人截止：{n}': 'My deadline: {n}', 'AoE，亚特兰大 {t}': 'AoE, {t} in Atlanta',
  '会议和投稿进度': 'Venues and progress', '按论文筛选': 'Filter by paper', '按状态筛选': 'Filter by status', '所有论文': 'All papers',
  '进行中和待定': 'Active and undecided', '全部': 'All', '只看在准备的': 'In preparation only', '已结束或不投': 'Finished or not submitting',
  '＋ 添加投稿目标': '＋ Add target', '会议或期刊': 'Venue', '正稿截止': 'Paper deadline', 'Workshop 截止': 'Workshop deadline', '我的进度': 'My progress', '下一步': 'Next step',
  '没有符合筛选条件的投稿目标。': 'No submissions match the filters.',
  '「个人截止」「我的进度」「下一步」可以直接改，改完自动保存。点名称看完整档案和检查清单。': 'Edit My deadline, My progress and Next step right here. Changes save by themselves. Choose a name for the full record and checklist.',
  '还没有日期': 'No date yet', '＋ 日期': '＋ Date', '官网': 'Website', '建议 {d}': 'Suggested: {d}', '摘要': 'Abstract', '正稿': 'Paper',
  // scoring, board, timeline
  '该把时间投在哪里': 'Where your time should go', '每项 1 到 5 分，5 分最好。初始分数只是估计，请按你的判断改。': 'Score each item from 1 to 5, where 5 is best. The first scores are only estimates, so change them as you see fit.',
  '权重（%）': 'Weights (%)', '现在合计 {n}%，会按比例换算。': 'The total is {n}%, so the weights are scaled to fit.', '为什么投这里': 'Why here',
  '契合度': 'Fit', '完成度': 'Readiness', '学术价值': 'Value', '时间': 'Time', '成本便利': 'Cost',
  '每篇论文走到哪一步': 'Where each paper stands', '＋ 添加投稿': '＋ Add submission', '拖动卡片，或用卡片里的选项换阶段。': 'Drag a card, or use the menu on it, to change its stage.',
  '还没选论文': 'No paper chosen', '下一步：{t}': 'Next: {t}', '合作者：{t}': 'With: {t}', '阶段': 'Stage', '已提交、审稿中': 'Submitted, under review', '有结果': 'Decided',
  '从截止日倒推的工作量': 'Work planned back from each deadline', '每条是截止前 42 天的准备期，橙色竖线是截止日，红线是今天，斜纹表示日期未定。': 'Each bar is the 42 days before a deadline. The orange line is the deadline, the red line is today, and stripes mean the date is not final.',
  '倒推计划': 'Back plan', '选择投稿': 'Choose a submission', '还没有带正稿或 workshop 截止日的投稿。': 'No submission has a paper or workshop deadline yet.',
  '{n} 准备期 {a} 到 {b}': '{n}, preparation from {a} to {b}', '{d}，{w}': '{w}, {d}', '（现在）': ' (now)', '截止前 {n} 天：': p => `${s(p.n, 'day')} before: `,
  '确认选题、贡献点和论文框架': 'Settle the topic, contribution and outline', '完成主要实验和数据收集': 'Finish the main experiments and data collection', '完成核心图表和结果分析': 'Finish the key figures and the analysis', '完成第一版全文': 'Finish the first full draft', '交给导师和合作者审阅': 'Send it to your advisor and coauthors', '修改论文、补充实验': 'Revise and run any extra experiments', '检查排版、匿名和参考文献': 'Check layout, anonymity and references', '正式提交并确认回执': 'Submit and check the confirmation', '官方截止，留作应急': 'Official deadline, kept as a buffer',
  // papers, toolkit
  '我有哪些成果可以写': 'Work I can write up', '＋ 添加论文': '＋ Add paper', '现状': 'Status', '核心贡献': 'Main contribution', '还差什么': 'Still missing', '合作者': 'Coauthors', '投稿去向': 'Where it could go', '还没有。': 'None yet.', '还没有论文。点「添加论文」开始。': 'No papers yet. Choose “Add paper” to start.',
  '投稿资源': 'Submission toolkit', '＋ 添加资源': '＋ Add resource', '＋ 添加{t}': '＋ Add', '复制文字': 'Copy text',
  '论文模板': 'Paper templates', '作者信息': 'Author details', '图表素材': 'Figures', '参考文献': 'References', '邮件模板': 'Email templates', '投稿规则': 'Submission rules',
  '审稿意见': 'Reviews', '在投稿档案里填写审稿意见后，会汇总到这里。': 'Reviews that you add to a submission are collected here.', '已录用论文': 'Accepted papers', '进度改为「录用」后，会出现在这里。': 'Papers appear here once their progress is Accepted.',
  // stored values
  '等公布': 'Not announced', '想法': 'Idea', '已选目标': 'Target chosen', '写作中': 'Writing', '内部审阅': 'Internal review', '待提交': 'Ready to submit', '已提交': 'Submitted', '审稿中': 'Under review', '录用': 'Accepted', '被拒': 'Rejected', '准备转投': 'Resubmitting', '不投': 'Not submitting',
  '摘要截止': 'Abstract deadline', '结果通知': 'Notification', '会议': 'Conference', '其他': 'Other', '官方': 'Official', '暂定': 'Tentative', '估计': 'Estimated', '自定': 'Set by me', '没写明': 'Not stated',
  '主会': 'Main conference', '期刊': 'Journal', 'P1 核心目标': 'P1 Core target', 'P2 很适合': 'P2 Good fit', 'P3 备选、转投': 'P3 Backup', 'P4 持续关注': 'P4 Keep watching',
  // forms
  '修改投稿': 'Edit submission', '添加投稿': 'Add submission', '修改日期': 'Edit date', '添加日期': 'Add date', '修改论文': 'Edit paper', '添加论文': 'Add paper', '修改资源': 'Edit resource', '添加资源': 'Add resource',
  '删除': 'Delete', '复制为转投': 'Copy for resubmission', '取消': 'Cancel', '保存': 'Save', '从 {n} 转投': 'Resubmitted from {n}',
  '请填写名称': 'Enter a name', '请选择日期': 'Choose a date', '结束日期不能早于开始日期': 'The end date cannot be before the start date', '链接要以 https:// 开头': 'Links must start with https://',
  '基本信息': 'Basics', '类型': 'Type', '对应论文': 'Paper', '优先级': 'Priority', '合作者、需要谁同意': 'Coauthors and who must agree', '备注': 'Notes', '还没选': 'Not chosen',
  '快速链接': 'Links', '征稿页面（CFP）': 'Call for papers', '投稿入口': 'Submission portal', '往届论文集': 'Past proceedings', '我的 Overleaf': 'My Overleaf',
  '研究契合': 'Research fit', '会议关注什么': 'What the venue looks for', '我的论文为什么适合这里': 'Why my paper fits here', '最适合的 Track': 'Best track', '往届相似论文': 'Similar past papers',
  '投稿要求': 'Requirements', '篇幅和格式': 'Length and format', '匿名审稿': 'Anonymity', '引用格式': 'Citation style', '补充材料': 'Supplementary material', '出版和存档': 'Publication and archiving', '重复投稿政策': 'Dual submission policy', '会议地点': 'Location', '注册费和预计成本': 'Fees and expected cost', '没有日期时显示': 'Shown when there is no date',
  '我的投稿计划': 'My plan', '暂定标题': 'Working title', '研究问题': 'Research question', '主要贡献': 'Main contributions', '方法': 'Method', '预期结果': 'Expected results', '还缺的实验': 'Missing experiments', '备选会议': 'Backup venue',
  '投稿检查清单': 'Submission checklist', '确认投稿资格和 Track': 'Check eligibility and track', '注册投稿系统账户': 'Create the submission account', '确认作者信息和顺序': 'Confirm authors and their order', '完成摘要注册': 'Register the abstract', '完成论文初稿': 'Finish the draft', '完成合作者审阅': 'Get coauthor reviews', '检查图表和参考文献': 'Check figures and references', '检查匿名和格式要求': 'Check anonymity and format', '上传并复查最终 PDF': 'Upload and recheck the final PDF', '保存投稿编号和确认邮件': 'Save the submission ID and confirmation email',
  '结果和反思': 'Outcome and lessons', '投稿编号': 'Submission ID', '结果': 'Decision', '学到什么': 'What I learned', '下一步投稿计划': 'Next submission plan',
  '事项': 'Title', '日期': 'Date', '结束日期（可不填）': 'End date (optional)', '可靠度': 'Reliability', '时区': 'Time zone', '来源链接': 'Source link', '属于哪个投稿': 'Belongs to', '论文或方向': 'Paper or direction', '名称': 'Name', '分类': 'Group', '链接': 'Link', '内容': 'Text',
};
let lang = 'zh';
try { if (localStorage.getItem('lang') === 'en') lang = 'en'; } catch {}
const tt = (key, p) => {
  let r = lang === 'en' ? EN[key] ?? key : key;
  if (typeof r === 'function') return r(p);
  if (p) r = r.replace(/\{(\w+)\}/g, (m, k) => p[k] ?? m);
  return r;
};

// Fixed text in the page: remember the Chinese original of each piece, then fill in either language.
const fixed = [];
{
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    if (n.nodeType === 3) {
      const [, before, key, after] = n.data.match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (key && n.parentElement.id !== 'lang') fixed.push(() => { const t = tt(key); n.data = before + t + after; });
    } else if (n.hasAttribute('aria-label')) { const key = n.getAttribute('aria-label'); fixed.push(() => n.setAttribute('aria-label', tt(key))); }
  }
}
function showLanguage() {
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  document.title = tt('学术会议投稿工作台');
  const b = document.getElementById('lang');
  b.textContent = lang === 'en' ? '中文' : 'English';
  b.lang = lang === 'en' ? 'zh-CN' : 'en';
  fixed.forEach(f => f());
}
