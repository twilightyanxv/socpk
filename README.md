# soc-efficiency-viewer

面向普通用户的**能效排行榜**，展示 `public/data/efficiency.json` 里的三个榜：

| Tab | 含义 | 数据来源 | 基准芯片 | 功耗区间 |
|---|---|---|---|---|
| **日常能效**（默认） | CPU 单核能效 | `mobile-soc-spec26`（SPEC 2026 INT） | 骁龙 8+ Gen1 | 1–4 W |
| **多任务能效** | CPU 多核能效 | `mobile-soc-efficiency-gb7`（GB6） | 骁龙 888 | 2–5 W |
| **游戏能效** | GPU 能效 | `mobile-soc-efficiency-snl`（3DMark SNL） | 骁龙 888 | 1–4 W |

得分 = `100 × (0.70 × 区间档指数 + 0.30 × 峰值指数)`，
其中**区间档指数**是芯片在功耗区间内的平均性能相对基准芯片的倍数
（区间里等距取 41 点求平均；低于曲线最低实测点按低功耗段线性外推，
高于曲线最高实测点取峰值）。

「日常能效」榜的区间档取每颗芯片在区间内平均分最高的那颗核，峰值取超大核。
详见仓库根目录 `接口说明.md`。

```bash
npm install
npm run dev
npm run build
npm run sync:data   # 从 ../data/efficiency.json 同步数据
```
