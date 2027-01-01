+++
title = "Madoka Launcher"
template = "landing.html"
description = "YMM4 / AviUtl / NeoUtl / Freya NLE / MacUtl / Zerium / SVVM / Beutl 専用の、バージョン・プラグイン・インスタンス管理アプリ"

[extra.devlab.home]
layout = "wide"

[[extra.devlab.home.blocks]]
type = "hero"
id = "hero"
actions = [
  { label = "Madoka Launcher 最新版をダウンロード", path = "https://github.com/zexium-org/madoka/releases" },
  { label = "GitHub", path = "https://github.com/zexium-org/madoka" },
]

[[extra.devlab.home.blocks]]
type = "content"
id = "direct-download"
body = """
<div class="download-platforms">
<p>或いは形式を選んで直接ダウンロード:</p>
<p data-platform-row="windows">Windows:
<a data-platform="windows" data-format="installer" href="https://github.com/zexium-org/madoka/releases">インストーラー (.exe)</a> /
<a data-platform="windows" data-format="portable" href="https://github.com/zexium-org/madoka/releases">ポータブル (.zip)</a></p>
<p data-platform-row="macosArm64">macOS (Apple Silicon):
<a data-platform="macosArm64" data-format="installer" href="https://github.com/zexium-org/madoka/releases">インストーラー (.dmg)</a> /
<a data-platform="macosArm64" data-format="portable" href="https://github.com/zexium-org/madoka/releases">ポータブル (.zip)</a></p>
<p data-platform-row="macosX86">macOS (Intel):
<a data-platform="macosX86" data-format="installer" href="https://github.com/zexium-org/madoka/releases">インストーラー (.dmg)</a> /
<a data-platform="macosX86" data-format="portable" href="https://github.com/zexium-org/madoka/releases">ポータブル (.zip)</a></p>
<p data-platform-row="linux">Linux:
<a data-platform="linux" data-format="installer" href="https://github.com/zexium-org/madoka/releases">AppImage</a> /
<a data-platform="linux" data-format="portable" href="https://github.com/zexium-org/madoka/releases">ポータブル (.tar.gz)</a></p>
<p><a href="https://github.com/zexium-org/madoka/releases">全リリース</a></p>
</div>
<p id="mac-arch-notice" hidden></p>
"""

[[extra.devlab.home.blocks]]
type = "features"
id = "features"
title = "概要"
description = "動画編集ソフト本体及び拡張プラグインのダウンロードと整理を簡単に行えます。完全無料・自由・オープンソースで、広告やトラッキング等は一切ありません。Windows、Linux 及び macOS に対応しています。"
items = [
  { title = "複数のソフト管理", description = "YMM4、AviUtl、NeoUtl、Freya NLE、MacUtl、Zerium、SVVM、Beutl の複数バージョンをまとめて管理。" },
  { title = "インスタンス管理", description = "複数の実行環境を一箇所で作成、実行、削除。" },
  { title = "非Windows対応", description = "Windows 以外の環境でも快適に管理ツールを動作。" },
]

[[extra.devlab.home.blocks]]
type = "content"
id = "details"
+++

## 対応ソフト

| ソフト | バージョン管理 | インスタンス管理 | プラグイン管理 |
| --- | --- | --- | --- |
| YMM4 | 対応 | 対応 | 対応（[おもちゃ箱参照](https://manjubox.net/ymm4/)） |
| YMM4 Lite | 対応 | 対応 | 対応（[おもちゃ箱参照](https://manjubox.net/ymm4/)） |
| ExEdit0 | 対応 | 対応 | 対応（[apm-data参照](https://github.com/team-apm/apm-data)） |
| ExEdit2 | 対応 | 対応 | 対応（[カタログ参照](https://github.com/Neosku/aviutl2-catalog-data)） |
| NeoUtl | 対応 | 対応 | 未対応 |
| Freya NLE | 対応 | 対応 | 未対応 |
| MacUtl | 対応 | 対応 | 未対応 |
| Zerium | 対応 | 対応 | 未対応 |
| SVVM | 対応 | 対応 | 対応（[SVVM catalog-v2参照](https://raw.githubusercontent.com/code-onigiri/SVVM/main/plugins/catalog-v2.json)） |
| Beutl | 対応 | 対応 | 対応（[Beutl ストア参照](https://beutl.beditor.net/ja/store)。有料パッケージはブラウザでの購入が必要） |

## よくある質問

{% <devlab.details summary="インストーラー形式とポータブル形式の違い"> %}
インストーラー形式は Windows が Inno Setup インストーラー (.exe、ユーザー単位)、macOS が .dmg、Linux が AppImage です。ポータブル形式は展開してそのまま実行する .zip / .tar.gz です。

いずれも未署名のため、Windows SmartScreen / macOS Gatekeeper の警告が出る場合があります。AppImage はシステムライブラリを同梱しないため、ホストに `libwebkit2gtk-4.1` と `libgtk-3` が必要で、AppImage 内では自己更新は使えません。
{% </devlab.details> %}

{% <devlab.details summary="バージョン管理とは"> %}
動画編集ソフトウェア本体のインストール、更新、削除等を簡単に行えます。
{% </devlab.details> %}

{% <devlab.details summary="インスタンス管理とは"> %}
複数の実行環境を一箇所で作成、実行、削除等できます。
{% </devlab.details> %}

{% <devlab.details summary="プラグイン管理とは"> %}
プラグインや拡張等のインストール、更新、削除等を簡単に行えます。
{% </devlab.details> %}

{% <devlab.details summary="Madoka Launcher は公式ですか"> %}
いいえ。Madoka チームは ゆっくりMovieMaker や AviUtl とは直接関係のない、有志による非営利チームです。
{% </devlab.details> %}

{% <devlab.details summary="Windows 以外でも AviUtl や YMM4 を動作させられますか"> %}
Madoka Launcher は現在、Wine 等の互換レイヤーや QEMU 等のエミュレーターによる Windows 以外の OS における Windows 専用のソフトウェアを動作させる機能は搭載しておりません。

NeoUtl と SVVM は Linux に、Freya NLE、Zerium、Beutl は Linux と macOS に、MacUtl は macOS に対応していますから、これらをご活用下さい。macOS では Freya NLE、MacUtl（Apple Silicon 限定）、Zerium（Apple Silicon 限定）、Beutl を管理できます。
{% </devlab.details> %}

{% <devlab.details summary="プラグインや本体の更新をどの様に検出しているのですか"> %}
AviUtl については、既存のプラグインマネージャーと同じリポジトリを参照します。全ての対応ソフトウェアについて Madoka は独自のデータベースを持ちませんから、最新への追従が容易になっています。

| ソフト名 | 参照元 |
| --- | --- |
| ExEdit0 | AviUtlのお部屋、AviUtl Package Manager 提供のリポジトリ |
| ExEdit2 | AviUtlのお部屋、AviUtl2 カタログ提供のリポジトリ |
| YMM4 / YMM4 Lite | 饅頭遣いのおもちゃ箱、GitHub上のリポジトリ |
| NeoUtl | Codeberg上のリポジトリ |
| Freya NLE | GitHub上のリポジトリ |
| MacUtl | GitHub上のリポジトリ |
| Zerium | GitHub上のリポジトリ |
| SVVM | GitHub上のリポジトリ、SVVM catalog-v2 |
| Beutl | GitHub上のリポジトリ、Beutl ストア |
{% </devlab.details> %}

{% <devlab.details summary="Beutl のインスタンス分離について"> %}
Beutl はインスタンスごとに `BEUTL_HOME` を分離します。設定・拡張機能・FFmpeg はインスタンス毎に保持されます。

Windows 版は公式インストーラをサイレント実行するため、レジストリのアンインストール項目と `.bep` 関連付けが書き込まれます。有料パッケージの購入は Beutl ストア（ブラウザ）で行って下さい。
{% </devlab.details> %}
