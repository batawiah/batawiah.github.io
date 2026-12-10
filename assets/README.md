# Website assets

`site.css` contains the responsive academic website styles and print layout. `site.js` provides the mobile menu, citation-copy control, and compatibility with earlier section links. All essential page content remains accessible without JavaScript.

## DG illustration

`dg-signature.svg`, `dg-spatial-approximation.svg`, and `dg-spatial-approximation-mobile.svg` show the same original illustrative construction: the cellwise P1 L2 projection of f(x) = sin(2 pi x + pi/7) on four equal cells of [0,1]. With cell center c, half-width a, local coordinate xi = (x-c)/a, q = 2 pi a, and theta = 2 pi c + pi/7, the projected polynomial is A + B xi, where A = sin(theta) sin(q)/q and B = 3 cos(theta) [sin(q)-q cos(q)]/q^2.

The dashed gray curve is f, and the crimson segments are its projection. Open endpoint markers in the larger diagrams distinguish one-sided traces. This is a spatial illustration, not a published PDE simulation or a claimed numerical experiment.

## Published CFL example

`filtered_rkdg_cfl.svg` and `filtered_rkdg_cfl_mobile.svg` are original plots of the numerical values reported in Table 1 of Benjamin Atawiah and Zheng Sun, *Filtered RKDG Methods: Fourier Analysis for the Second-Order Case*, Journal of Scientific Computing 109, article 34 (2026), https://doi.org/10.1007/s10915-026-03437-y.

The data are in `../files/filtered_rkdg_cfl.csv`. The compact filtered family uses periodic unit-speed linear advection, a uniform mesh, piecewise linear DG elements, upwind fluxes, and explicit midpoint time integration. Its Fourier criterion bounds the amplification matrix spectral radius by one. At d1 = 1 the scheme is the unfiltered compact scheme, not standard RKDG. Values retain the table's two-decimal precision; the joining line is a visual guide, not a separately computed stability boundary. The comparison is not a runtime measurement.

No publisher figure or article PDF is reproduced. Each plot has a text description, a responsive mobile variant, and an adjacent accessible HTML data table.
