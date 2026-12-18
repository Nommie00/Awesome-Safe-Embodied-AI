# Develop in a fork · 在 Fork 中开发

[Fork on GitHub](https://github.com/Nommie00/Awesome-Safe-Embodied-AI/fork) · [Daily feed](data/discovery.json) · [Matching rules](tools/discovery.py)

## Permission

You may fork this project on GitHub and modify the project's original code in your fork or a local clone to develop your own features, including language model integrations. Papers, abstracts, external data and other third-party materials remain subject to their original terms.

你可以在 GitHub 上 Fork 本项目，在自己的 Fork 或本地副本中修改项目原创代码，自行开发新功能，包括接入大模型。论文、摘要、外部数据等第三方材料仍适用各自的条款。

## Data format

The main project uses rule-based matching. You can start from the saved JSON without running a network job or signing up for a service. Run this example from the repository root.

```python
import json
from pathlib import Path

feed = json.loads(Path("data/discovery.json").read_text(encoding="utf-8"))
for day in feed["days"]:
    for paper in day["papers"]:
        print(day["date"], paper["id"], paper["title"])
```

The dates refer to arXiv announcements, newest first. An announcement can have zero matches. Each record includes the title, authors, English abstract, categories and match signals. Use the arXiv ID as the key for separate, derived results. Keep the original metadata intact.

To customize retrieval, edit the `classify` function in [tools/discovery.py](tools/discovery.py). The [daily view](web/daily.js) uses the same six topic keys. To build and test the site locally, run these commands with Python 3.10 or later and open `docs/index.html`.

```sh
python tools/build.py
python tools/build.py --check
python -m unittest discover -s tests
```

Keep any model integration in your own fork. Keep private configuration outside the published site and version control. Check your fork's project URLs and workflow settings before deployment.

## 中文说明

主项目保持规则检索。上面的示例直接读取现有的每日论文数据，无需联网。数据按公告日倒序排列，每篇包含标题、作者、英文摘要、分类和匹配依据。

如果只想改筛选规则，可以从 `tools/discovery.py` 中的 `classify` 函数开始。若自行接入模型，建议在自己的 Fork 中单独读取 JSON，以 arXiv 编号保存衍生结果，保留原始数据和出处。请勿将私人配置提交到仓库或嵌入公开网页。部署自己的站点前，请核对项目链接和工作流设置。
