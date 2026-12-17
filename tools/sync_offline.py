"""用两份 INI 更新双击 index.html 时使用的离线副本。仅需 Python 3 标准库。"""
from pathlib import Path
import json

BANK_DIR = Path(__file__).resolve().parents[1] / "banks"


def main():
    banks = {}
    for key in ("thunder", "motion"):
        path = BANK_DIR / (key + ".ini")
        text = path.read_text(encoding="utf-8-sig").strip()
        if not text.startswith("【主库】") or "\n【概率】" not in text:
            raise SystemExit(f"请检查 {path.name} 的主库和概率行。")
        banks[key] = text
    data = json.dumps(banks, indent=2, ensure_ascii=False)
    output = "// 由 tools/sync_offline.py 生成。在线版读取同目录的 INI 文件。\n"
    output += "'use strict';\nwindow.offlineBanks = " + data + ";\n"
    (BANK_DIR / "offline.js").write_bytes(output.encode("utf-8"))
    print("已更新 banks/offline.js")


if __name__ == "__main__":
    main()
