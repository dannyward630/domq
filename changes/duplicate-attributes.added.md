The parser reports `DuplicateAttribute` at a repeated attribute name on the
same start tag. Each name is checked against the first 64 and the previous
64 names. `domq lint` warns with `duplicate-attr`. The tree still keeps every
attribute in order and `attr()` returns the first value
([#86](https://github.com/iamsaquib8/domq/issues/86)).
