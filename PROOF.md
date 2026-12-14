# Two excluded dot-product cases for genus two, and a four-pole reduction

**Scope.** This note concerns the last conjecture in §5 of Austin Ulrigg,
[arXiv:2612.12823v1](https://arxiv.org/pdf/2612.12823v1), not the full
simple-triangulation Grünbaum question on the orientable surface of genus two.
Ulrigg's Lemma 2 gives a dot-product construction with a central graph \(Y'\)
formed by contracting disjoint edges of a snark \(Y\), and attachments \(S'_i\)
formed by identifying the subdivision vertices of two disjoint edges of snarks
\(S_i\). Their orientable genera add. Every face boundary is a simple cycle, no
two faces share more than one edge, \(Y'\) is simple, and the four slots of the
two factors have matching alternating/nonalternating status. Moreover, the
two opposite pairs of faces at each attachment vertex do not share an edge
anywhere. We follow Ulrigg's convention (p. 1) that a snark is a bridgeless cubic
graph with no Tait coloring. The stricter girth and cyclic-connectivity
conditions apply only to his finite searches in §3.

We establish:

1. The planar central factor with **two** attachments cannot occur, even
   without matching cyclic-order hypotheses.
2. The two toroidal factors with **nonalternating** cyclic orders cannot
   occur.
3. For the still-open case there is a direct four-pole formulation. Moreover,
   a genus-two counterexample with an **induced separating four-cycle whose
   two sides each have genus one** must realize the exact complementary
   pair of local signatures \(\{A,B\}\) and \(\{C,O\}\). Conversely, compatible
   embedded blocks with these signatures give a simple genus-two
   counterexample. Girth and cyclic connectivity are not extra conditions in Ulrigg's conjecture, although they are part of the finite catalog he searched.

## 1. Coloring two plane quadrilaterals

**Lemma 1.** Let a graph be embedded on the sphere and let one or two of its
faces have simple boundaries of length four. There is a proper vertex
four-coloring in which each designated face uses exactly three colors.
The designated faces need not be vertex-disjoint. Assume the graph has no
loops (parallel edges, if any, can be ignored for proper coloring).

Add a fresh vertex at the center of each designated face, joined to its four
corners, and apply the Four Color Theorem; delete the fresh vertices. Each
designated face now has at most three colors.

Suppose one face is colored \(a,b,a,b\) in cyclic order, with complementary
colors \(c,d\). In each of the two complementary matchings
\[
\{\{a,c\},\{b,d\}\},\qquad
\{\{a,d\},\{b,c\}\},
\]
at least one color pair has its two repeated-color corners in different
Kempe components. Indeed, a pair of connecting paths for both pairs would
join alternating endpoints of a disk: their interiors are outside the open
face and on the sphere the exterior is a disk; they must intersect. They
cannot intersect because their color sets are disjoint. Interchange the
indicated two colors on the component of just one of its two corners; this
makes the face use three colors.

Now suppose the other face has cyclic color pattern \(x,y,x,z\) and let \(w\)
be its missing color. The only swap color-pairs that can change its number
of colors are \(\{x,w\}\) and \(\{y,z\}\). If the pair includes \(x\) and one
of \(y,z\), the two \(x\)'s and that other corner lie in the same component,
being adjacent to it. If the pair includes \(w\) and one of \(y,z\), that
single corner can change without changing the number of colors. These
cases exhaust the four safe pairs. The two unsafe pairs are complementary.
Consequently one of the two complementary matchings for the first face
consists entirely of safe pairs, and we can use its available repair.
Finally, repairing one face while the other is bichromatic cannot turn the
other into a four-colored face: a single swap introduces at most one new
color on a two-colored face. Repair any remaining bichromatic face while
protecting the now good one. This proves the lemma.

### The planar central factor

Let \(T=(Y')^*\) be the cellular dual of a planar central factor with two
contracted edges. It is loopless and simple: a loop would mean a primal
edge is incident to the same face on both sides, contradicting the use of
simple boundary cycles, and distinct faces share at most one edge.
At each degree-four vertex the four incident faces are distinct, again
because the facial boundaries are simple. Thus \(T\) has two designated
simple quadrilateral faces and otherwise triangular faces.

Use Lemma 1, label the four colors by \(\mathbb F_2^2\), and give each
primal edge the nonzero difference of its two face colors. At cubic
vertices the colors are all distinct. At a designated vertex write the
face colors as \(c_0,c_1,c_2,c_3\) cyclically and the four edge values as
\(d_i=c_i+c_{i+1}\), taking suffixes modulo four. We have
\[
d_0+d_2=d_1+d_3=c_0+c_1+c_2+c_3\ne0.
\]
The nonzero assertion follows because exactly three distinct colors occur,
and the repeated color cancels. When a contracted edge is split back in
the **alternating** order, the two opposite half-edges at each end
therefore have different colors, and the sum on either pair is the missing
third color, used for the restored edge. This simultaneously restores both
edges and gives a Tait coloring. No independence of the two quadrilateral
boundaries was used.

If either contracted edge is **nonalternating**, locally expand the two
vertices on the sphere. A nonalternating expansion is drawable with no
crossing; an alternating one is drawable with one crossing. The resulting
bridgeless cubic graph therefore has a drawing with at most one crossing
and is Tait-colorable by the Four Color Theorem or by the one-crossing
theorem of Jaeger, respectively. The latter is the exact prior result
used by Ulrigg in §5. Thus \(Y\) cannot be a snark in the planar branch.

## 2. A toroidal snark with simple facial cycles has two dual digons

A digon here is a pair of distinct parallel edges of the **dual graph**,
not a face of the dual. We count different edge sets.

**Lemma 2.** Let \(G\) be a bridgeless connected cubic graph
with no Tait coloring, cellularly embedded in the torus with all facial
boundaries simple cycles. Its dual contains two digons with disjoint edge sets.

Use Yuta Inoue, Ken-ichi Kawarabayashi, Atsuyuki Miyashita, Bojan Mohar and
Tomohiro Sonobe, [arXiv:2505.07002v1](https://arxiv.org/html/2505.07002v1),
Theorem 1.3, §2 Definition 2.2 and the inverse expansions there. This
classifies the cyclically four-edge-connected cores as the Petersen graph
and its indicated members of the Blanuša families. The paper's abstract
explicitly gives the general connected bridgeless cubic version: such G
is obtained from a core K by replacing vertices with connected planar
three-poles (remove a vertex of a planar 2-connected cubic graph).
The connected bridgeless cubic case is 2-connected because a cut vertex
of degree three would leave a component incident to just one bridge.

We first show each vertex replacement can be confined to a disk in the
given embedding, so we can recover the core embedding and transfer the
short dual curves back. The core has a Petersen minor: each inverse
four-edge-cut expansion is a minor operation, since the two prescribed
reconnection pairs can be linked by vertex-disjoint paths in I4. For
explicit labels use the exterior pentagon 0,1,2,3,4, interior star
5,6,7,8,9 with star step two, spokes i to i+5, and delete 0,5.
The two paths are 1,6,9,4 and 7,2,3,8. The Petersen graph with any vertex
deleted is nonplanar: by transitivity delete 0 and suppress 1,4,5,
giving K3,3 with parts {2,8,9} and {3,6,7}. It follows that K-v is
nonplanar for any vertex v, by discarding whichever branch set of its
Petersen minor model contains v (or retaining the full minor if none
contains v).

For a connected replacement three-pole L at v, its complement is
connected (the core minus v is connected) and has K-v as a minor by
contracting the other three-poles. In a toroidal embedding take a
regular neighborhood N of L crossing just its three attachment edges.
The complement graph lies in one complementary component of N; this
component must have genus one because that graph is nonplanar. The
Euler identity for N and its complementary components, displayed below,
forces N to have genus zero, the component holding the complement to
have just one boundary, and any other complementary components to be
disks. The latter contain no graph outside L by connectedness. Fill
those empty disks to obtain a disk in which L can be replaced by a
three-star with the same attachment points. Repeat for each replacement;
each intermediate graph still contains K as a minor and is nonplanar,
so its connected torus embedding is cellular (its regular neighborhood
has genus one, and its complements are disks).

Any dual noose crossing only one or two prescribed edge interiors in the
reduced embedding can avoid the vertex disks. First move any crossing in
a vertex disk along its incident ray to the outside edge. Then push each
arc of the noose inside the disk across the boundary interval of the
star sector containing it. The curves recover to the original graph
crossing the corresponding distinct retained edges. In particular a
loop in the core dual would give a 1-noose in the original graph, hence
a dual loop there, impossible by the original simple-face hypothesis.
It remains to prove the two 2-nooses for a core with loopless dual.

If the core is not the Petersen graph, its last four-edge-cut expansion
supplies a copy of I4 (the Petersen graph minus adjacent vertices), with
connected complement H; reconnecting its four distinct attachment edges
in the prescribed pairs gives a smaller snark. We use this structural
consequence, not uniqueness of a toroidal embedding.

For the Petersen graph the dual has five vertices and 15 edges by Euler,
and is loopless by the facial hypothesis. At most ten distinct
unordered pairs of endpoints are available, so the sum over endpoint pairs
of \(\lfloor\text{multiplicity}/2\rfloor\) is at least three.

For a non-Petersen graph take a small connected regular neighborhood \(N\)
of \(L\) whose boundary crosses each attachment edge exactly once and
meets no other edge. The four attachment vertices of \(L\) are the four
degree-two vertices. To see their distribution in a sphere embedding of
\(L\), suppress these four vertices. The result is \(K_4\), and the four
subdivided edges form a four-cycle of \(K_4\). The four spherical faces of
\(K_4\) are precisely its four triangles, each meeting two of the subdivided
edges. Hence if \(N\) has genus zero, every boundary circle of \(N\)
crosses at most two of the attachment edges.

The connected graph \(H\), together with the outside segments of the four
attachment edges, lies in one complementary component \(D\) of the
interior of \(N\). It cannot be a disk: if it were, draw the two prescribed
replacement edges in the complementary disk of the sphere. Their endpoints
are the four marked boundary points, so the two arcs can be drawn with at
most one crossing. This gives a sphere drawing of the smaller snark with
at most one crossing, a contradiction to the prior one-crossing theorem.

For completeness the genera of complementary pieces satisfy, with \(b_D\)
the number of boundary components of \(D\),
\[
1=g(N)+\sum_D(g(D)+b_D-1).
\]
This follows by adding Euler characteristics along boundary circles.
If \(g(N)=1\), all its complementary components are disks, already
excluded. Thus \(g(N)=0\), and the component containing \(H\) meets at
least two boundary circles because each circle sees at most two of the
four attachments. The displayed identity forces this component to be
an annulus, each of whose two boundary circles crosses exactly two of
the four attachment edges. The circles are nonseparating: the connected
neighborhood and annulus remain joined along the other boundary when
one is cut. Traversing one circle crosses two edges and passes through
two faces; these faces are distinct because the dual is loopless. This
gives two parallel dual edges. The two circles cross disjoint sets of
edges. This proves Lemma 2.

### The nonalternating toroidal central factor

If a toroidal \(Y'\) has just one contracted edge and the four slots at
the contraction vertex are nonalternating, split the vertex in a disk
along the two consecutive pairs and restore the edge. The resulting \(Y\)
remains cellular on the torus with simple facial cycles. There were four
distinct faces at the split vertex. Each original facial boundary remains
a cycle (replace its one visit to the contracted vertex by one vertex or
the new edge). Only the two faces on the opposite sectors between the split
groups acquire a new common edge. They originally shared at most one
edge. Consequently the dual of \(Y\) has at most one digon. Lemma 2
contradicts this for a snark. By the matching-order condition the corresponding
nonalternating dot product is impossible.

Ulrigg's prior genus argument excludes any number of factors other than
\(k=2\) with the central sphere or \(k=1\) with both factors on the torus:
one cannot take an attachment on the sphere and if \(k=1\) a central
sphere is excluded by the same one-crossing argument. Thus only the
**alternating \(k=1\) toroidal case** remains.

## 3. The four-pole boundary description

[The supplement](SUPPLEMENT.md) removes the inducedness assumption from the forward signature restriction below and states the exact simplicity condition for the converse.

A toroidal near-triangulation with exactly one quadrilateral and otherwise
triangles corresponds dually to a map with one degree-four vertex. A
boundary signature means a coloring of the lines of the four-pole, or
equivalently an assignment of the three nonzero \(\mathbb F_2^2\) values
to the edges of the near-triangulation so each triangular face uses all
three. There is no vertex-coloring assumption on a torus. Summing the
triangular face equations shows that the four boundary values sum to
zero. Up to a global permutation of colors they thus have one of four
cyclic types:
\[
 O=0000,\qquad A=0011,\qquad B=0110,\qquad C=0101.
\]
Here the digits are **names for nonzero values**, not group values.

- Splitting the central degree-four vertex between the two alternating
  opposite pairs gives a Tait coloring precisely with \(A\) or \(B\).
- Smoothing the attachment degree-four vertex by joining opposite stubs
  gives a Tait coloring precisely with \(C\) or \(O\).
- A diagonal of the quadrilateral in a nonalternating split gives a
  triangular completion with boundary types \(B,C\), or \(A,C\) for the
  other diagonal. This follows by checking that on both sides the
  two outer edges have different nonzero values, which determine the
  shared diagonal value.
- The four triangles formed by adding a vertex in the face can be colored
  exactly with types \(O,A,B\). With \(d_0,\ldots,d_3\) on the boundary,
  the successive spoke values are \(s,s+d_0,s+d_0+d_1,s+d_0+d_1+d_2\).
  A nonzero choice for all four exists precisely when the four indicated
  partial sums omit at least one group element. This fails exactly for
  the alternating two-value type \(C\).

In particular, suppose a simple triangulation of the double torus has an
induced separating 4-cycle with punctured tori on either side. Cut along
it and cap each side by a quadrilateral. The resulting two near-
triangulations are simple. Neither diagonal edge already exists on a
side, by inducedness. By the established toroidal Grünbaum theorem
(Inoue et al., Theorem 1.3), both diagonal completions and the center
completion of each side are colorable. If \(P\) is the type support of
one side, then
\[
P\cap\{A,C\}\ne\varnothing,\quad
P\cap\{B,C\}\ne\varnothing,\quad
P\cap\{O,A,B\}\ne\varnothing.
\]
A global coloring exists exactly when the two supports intersect,
using the same cyclic numbering on both sides: if a type occurs on
both sides, permute their three colors to agree on the boundary and
glue. The only disjoint pair satisfying the three requirements is
\(\{A,B\},\{C,O\}\). For if neither set avoided \(C\) they would
intersect there, and a set avoiding \(C\) must contain \(A,B\).
The other can then meet the third requirement only by \(O\) and the
first two only by \(C\).

Conversely, if two such toroidal quadrilaterals have these disjoint
supports, their boundary gluing is a simple triangulation with no
Grünbaum coloring, provided the gluing identifies just the two boundary
cycles in corresponding cyclic order. Simplicity follows because
neither block has a boundary diagonal and the only shared edges after
gluing are the four boundary edges. This is a statement about near-
triangulations and does not assume girth five or cyclically four-edge-
connected inverse cubic graphs. The pair of local signatures isolates
the two uncolorable inverse operations. To see their connectedness and
bridgelessness, let X be the degree-four vertex deletion. Consecutive
neighbors of the deleted vertex have a path in a simple facial boundary
avoiding that vertex, so X is connected. In the central split, an ordinary
bridge would remain one upon contraction, contradicting the simple
facial boundaries, while the new split edge is not a bridge by
connectedness of X. In the attachment smoothing, a bridge b would have
to be an edge of X separating both opposite pairs internally on separate
sides. Then b and the two opposite spokes at one side form a three-edge
cut in the degree-four graph. Such a cut is a mod-2 dual cycle, hence a
triangle in the simple dual. But opposite sides of a simple quadrilateral
share no endpoint, so this is impossible. This proves bridgelessness;
parallel edges in an inverse uncolorable cubic graph, if present, can
be explicitly tracked rather than assumed away.

## Source and novelty boundary

- Ulrigg, [arXiv:2612.12823v1](https://arxiv.org/abs/2612.12823v1),
  Lemmas 1–2 and §5, explicitly proposed that neither genus-two scenario
  is possible and performed searches on specified small snarks. His
  published genus-three counterexamples show that allowing three
  planar central crossings cannot be excluded by Lemma 1.
- The one-crossing theorem is François Jaeger, as cited in Ulrigg's
  reference [13] and applied in his §5. The nontrivial established
  toroidal theorem we use is the above Theorem 1.3 and the description
  of its graph families. It does not by itself decide the alternating
  contraction, which is a drawing without a toroidal reconstruction.
- [Davis's audit](https://itsdavis.com/solved-conjectures/results/grunbaum-even-double-torus/even-audit/)
  permits parallel edges in its triangulations, calls them essential
  digons in the examples, and expressly distinguishes the simple
  question. It does not settle the branch here.
- This note makes no assertion that the remaining alternating
  quadrilateral signature is impossible for arbitrary size.
