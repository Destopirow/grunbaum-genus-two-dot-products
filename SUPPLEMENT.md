# Supplement: the separating cycle need not be induced

In PROOF.md, Section 3's inducedness assumption is convenient but not
needed for the two signature restrictions from diagonals. Lemma 2 in
that note gives a slightly stronger torus theorem: any loopless torus
triangulation with every triangular face a simple triangle and with at most
one pair of parallel edges is Grünbaum-colorable. Indeed, its cubic
geometric dual has simple facial boundary walks (even if some length is
two), because each triangle visits any given vertex just once. A bridge
in the dual would give a loop in the given triangulation. If the dual
were not Tait-colorable then Lemma 2 would produce two digons with
disjoint edge sets in the triangulation, impossible. Here a simple
facial walk in a multigraph never revisits a vertex and may have length
two with two different edges.

Now let any simple torus near-triangulation have one simple
quadrilateral face. Inserting either diagonal inside that face may
make one parallel pair if the same diagonal edge already exists
outside the face. It makes at most that single pair, does not make
loops, and leaves all faces simple triangles. The strengthened theorem
therefore gives A or C for one completion and B or C for the other.
Coning gives O or A or B, exactly as above, without missing-diagonal
hypotheses.

Consequently in any simple genus-two triangulation a simple 4-cycle
separating two punctured tori gives two torus blocks whose color supports
must overlap, unless they are the exact complementary pair
{A,B} and {C,O}. This conclusion is valid even if either boundary
diagonal occurs outside the separated face. Conversely the gluing
equivalence holds as a simple-triangulation construction provided no
one diagonal is an edge in both blocks; if it is present in both, the
gluing creates a parallel pair and is not a simple example. If an
obstruction has the complementary pair, each of its two blocks has
four distinct exterior triangles along the boundary: a triangle
meeting two boundary edges necessarily meets two consecutive ones
and would require their colors to differ, excluding one member of
{A,B} and excluding O. This also proves the degree-four primal
contractions are simple. Existing diagonal edges on the attachment
side still prevent the particular opposite-face hypothesis of
Ulrigg Lemma 2, even though the general gluing analysis is valid.

Moreover every existing diagonal is essential relative to the
quadrilateral. If chord d joins two opposite corners of the quadrilateral
Q, the graph Q+d has a disk and two complementary paths forming
triangles with d. The two triangles are homologous mod 2. If the chord
in the exterior is boundary-parallel, at least one of the triangular
curves bounds a disk disjoint from the interior of Q: this follows by
cutting the punctured torus along the boundary-parallel arc, which cuts
off a disk between d and one boundary path. The sum over all triangular
faces of this disk says that its three boundary edges sum to zero.
They are nonzero, hence all distinct, requiring two consecutive Q
edge values to differ. This again excludes either O (if applicable)
or one of A,B. Thus any chord of a putative obstructing block must be
an essential proper arc in the punctured torus.
## Sharpness and prior art

Bojan Mohar, Eckhard Steffen and Andrej Vodopivec,
[Relating Embedding and Coloring Properties of Snarks](https://www.sfu.ca/~mohar/Reprints/2008/BM08_AMC1_Steffen_Snarks.pdf),
Ars Mathematica Contemporanea 1 (2008), 169–184, §1, provide G26's
13 face cycles, and state this torus embedding has defect 2. This
already gives a sharp example for our new genus-one conclusion.
An independent replay in verify_G26.js checks the face system,
orientability and genus, exactly two edge-disjoint digons (faces 2 and
4 share 3–8 and 2–6; faces 5 and 6 share 10–16 and 9–15), and no Tait
coloring (603 nodes with the three incident colors fixed at one vertex).
Thus sharpness is for a fixed torus embedding, not a claim that a
2008 result proved the all-torus lower bound. Their Lemma 8 is an
equivalence concerning embeddings in arbitrary orientable genus; its
construction does not assert the required genus-preserving implication.

