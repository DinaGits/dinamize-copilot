"""Testes estruturais (stdlib). Não são homologação real no Claude/Dinamize."""
import json, pathlib, subprocess, sys, tempfile, unittest, zipfile

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import clientpkg, validate  # noqa: E402


class Repo(unittest.TestCase):
    def test_validate_sem_erros(self):
        erros, _ = validate.run()
        self.assertEqual(erros, [])

    def test_sem_extensao_ativa(self):
        for nome in ("chrome-extension", "content", "package.json"):
            self.assertFalse((ROOT / nome).exists(), nome)

    def test_pacote_publico_sem_termos_internos(self):
        files = clientpkg.build_files()
        self.assertEqual(clientpkg.forbidden_hits(files), [])
        self.assertNotIn("skills/dinamize-copilot-treinamento", " ".join(files))

    def test_sanitizacao_barra_termo_injetado(self):
        files = {"x.md": b"conta de teste scriptlari"}
        self.assertTrue(clientpkg.forbidden_hits(files))
        self.assertTrue(clientpkg.forbidden_hits({"x.md": "Nexos.jr".encode()}))
        self.assertTrue(clientpkg.forbidden_hits({"x.md": b"contato fulano@gmail.com"}))
        self.assertFalse(clientpkg.forbidden_hits({"x.md": "anexos do e-mail".encode()}))

    def test_build_reprodutivel(self):
        def build():
            subprocess.run([sys.executable, str(ROOT / "scripts" / "build_dist.py"), "--allow-dirty"], check=True, capture_output=True)
            v = clientpkg.manifest()["version"]
            return (ROOT / "dist" / f"dinamize-copilot-cliente-v{v}.zip").read_bytes()
        a, b = build(), build()
        self.assertEqual(a, b)
        v = clientpkg.manifest()["version"]
        with zipfile.ZipFile(ROOT / "dist" / f"dinamize-copilot-cliente-v{v}.zip") as z:
            self.assertIn(".claude-plugin/plugin.json", z.namelist())
        self.assertTrue((ROOT / "dist" / "marketplace-publico" / ".claude-plugin" / "marketplace.json").exists())
        self.assertTrue((ROOT / "dist" / "SHA256SUMS.txt").exists())

    def test_plugin_publico_sem_plugin_de_treinamento(self):
        m = json.loads((ROOT / "dist" / "marketplace-publico" / ".claude-plugin" / "marketplace.json").read_text()) \
            if (ROOT / "dist").exists() else {"plugins": [{"name": "dinamize-copilot"}]}
        self.assertEqual([p["name"] for p in m["plugins"]], ["dinamize-copilot"])


class Validador(unittest.TestCase):
    def test_detecta_segredo(self):
        self.assertTrue(validate.SECRET.search("token ghp_" + "a" * 30))
        self.assertTrue(validate.SECRET.search("-----BEGIN PRIVATE KEY-----"))
        self.assertFalse(validate.SECRET.search("texto comum"))

    def test_frontmatter(self):
        fm = validate.frontmatter('---\nname: "x"\ndescription: "y"\n---\ncorpo')
        self.assertEqual(fm["name"], "x")
        self.assertIsNone(validate.frontmatter("sem frontmatter"))


if __name__ == "__main__":
    unittest.main()
