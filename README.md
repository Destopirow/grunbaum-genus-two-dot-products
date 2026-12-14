# Two genus-two Grünbaum dot-product exclusions and a toroidal sharp bound

Research note, 14 December 2026. **The simple double-torus Grünbaum
problem remains open.** This note excludes two routes in
[Austin Ulrigg’s §5 dot-product conjecture](https://arxiv.org/html/2612.12823v1#S5):

1. A planar central factor with two attachments cannot produce the
   required graph. The key is a four-colouring of a plane graph in which
   two designated quadrilateral faces each use exactly three colours.
2. With two toroidal factors, the nonalternating central split is
   impossible. A bridgeless cubic uncolourable cellular torus map with
   simple facial cycles has at least two edge-disjoint parallel pairs in
   its dual. A single nonalternating split can create at most one.

The alternating two-torus branch is **not** decided. For a simple
separating quadrilateral with a punctured torus on each side, the
only possible uncolourable matching instance has complementary
local boundary-colour supports {A,B} and {C,O}. Existing outside
diagonals do not invalidate this necessary condition; they affect
which gluings stay simple and which satisfy Ulrigg’s original
hypotheses.

## 中文摘要

Grünbaum 问题问：把曲面切成三角形后，能否给每条边涂三种颜色，
让每个三角形的三条边颜色都不同？简单双环面的情形仍未解决。
这里排除了 Ulrigg 点积构造的两条具体路线，只余一个交替拼接分支。
另证明了环面上一个可达的下界：满足文中面边界条件、不能三边染色的
三次图，其对偶至少有两组互不共边的平行边对。

## Proof and verification

- [Proof of both exclusions and the core lemma](PROOF.md)
- [Non-induced separating four-cycles and the sharp example](SUPPLEMENT.md)
- [Standalone sharp-example check](verify_G26.js)

The proofs use the Four Color Theorem, Jaeger’s one-crossing theorem,
and the published genus-one classification of
[Inoue, Kawarabayashi, Miyashita, Mohar and Sonobe](https://epubs.siam.org/doi/10.1137/1.9781611978971.218).
These are cited as prior results, not open hypotheses. The 26-vertex
sharp example is from [Mohar, Steffen and Vodopivec, §1](https://www.sfu.ca/~mohar/Reprints/2008/BM08_AMC1_Steffen_Snarks.pdf).
This note does not claim a new example. Run `node verify_G26.js` for
a check of its embedding, two pairs and failed edge colouring.
The two exclusions and the reduction require no new large enumeration.

Keywords: Grünbaum colouring, Grünbaum conjecture, orientable genus two,
double torus, polyhedral embedding, toroidal triangulation, snark,
Tait colouring, digon, dot product, separating 4-cycle, Ulrigg,
arXiv:2612.12823, G26.
