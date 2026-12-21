# Contribuindo

1. Branch a partir de `main`: `knowledge/<tema>`, `feat/<tema>` ou `fix/<tema>`.
2. Procure antes de criar (`grep -ri`). Acrescente ao arquivo existente; não apague (use `[SUBSTITUÍDO por …]`/`[DESATUALIZADO em DD/MM/AAAA]`).
3. Fato novo = evidência (`VP`, `DO`, `PV`, `IN`, `ND`, `PE`) + data. Sem dados pessoais, credenciais ou clientes reais.
4. `python3 scripts/validate.py` e `python3 -m unittest discover -s tests`.
5. Atualize `CHANGELOG.md` (e a versão, se for release). PR com o modelo; só o mantenedor faz merge e publica.
