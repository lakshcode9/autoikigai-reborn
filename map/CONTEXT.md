# Map: how to read it

The code is the source of truth. Cards cite it and never replace it.

- **live**: in use. Build against it.
- **leftover**: still present, no longer the main path.
- **ghost**: present but nothing imports or serves it.

A card with `status: stub` only says which file owns the thing. Read that file.

`/demo` is the page in `src/app/demo/`. The root `demo/` folder is a separate, unserved leftover.

After editing cards, from the repo root:

    python3 -I map/_tools/index.py map/objects/site map/objects/booking
    python3 -I map/_tools/links.py
