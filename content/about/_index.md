+++
title = "Zexium"
template = "landing.html"
description = "プレアルファ版。まだ使うには早すぎる「金の卵」です。"

[extra.devlab.home]
layout = "wide"

[[extra.devlab.home.blocks]]
type = "hero"
actions = [
  { label = "ダウンロード", path = "@/about/downloads/_index.md" },
  { label = "GitHub", path = "https://github.com/zexium-org/zexium" },
]

[[extra.devlab.home.blocks]]
type = "features"
title = "特長"
items = [
  { title = "慣れた操作感", description = "様々なソフトウェアの魅力を抽出した動画編集ソフトウェアです。" },
  { title = "Linux・Windows で動作", description = "macOS も将来的にサポートする予定です。" },
  { title = "GPU による高速プレビュー", description = "QRhi による、クロスプラットフォームで高速なプレビューを備えます。" },
  { title = "オープンソース", description = "AGPL-3.0-or-later で公開。Rust 及び C 向けの SDK で拡張できます。" },
]

[[extra.devlab.home.blocks]]
type = "content"

[[extra.devlab.home.blocks]]
type = "cta"
title = "Zexium を入手する"
description = "Madoka Launcher を使うと、バージョンやプラグインをまとめて管理できます。"
actions = [
  { label = "ダウンロード", path = "@/about/downloads/_index.md" },
  { label = "Madoka Launcher", path = "@/madoka/_index.md" },
]
+++

## インフォメーション

{% <devlab.details summary="新しい GUI クレートを開発しています"> %}
Zexium はこれまで、様々な GUI を採用し、検証してきました。しかし、どの GUI も Zexium のニーズを満たすことは難しかったので、Zexium の開発を休む傍ら、新しい GUI クレート「contixion」を開発することにしました。仕様や実装の基盤は既に堅牢に固められつつあり、開発を再開する際に、Zexium の GUI 実装を contixion に移植する予定です。現在 contixion は非公開です。
{% </devlab.details> %}

{% <devlab.details summary="Madoka Launcher をリリースしました"> %}
[Madoka Launcher](@/madoka/_index.md) は、Zexium だけでなく、AviUtl（ExEdit 0 / 2）、YMM4、Freya-NLE、MacUtl 等のバージョン、複数インスタンス、プラグインを一箇所で管理できる便利なツールです。AviUtl２カタログ等の既存のリポジトリを参照するため、常に最新のプラグインを簡単にダウンロードすることが可能です。
{% </devlab.details> %}

{% <devlab.details summary="大学受験の為に Zexium の開発を休止しています"> %}
2027 年度に開発を再開する予定です。
{% </devlab.details> %}

{% <devlab.details summary="Zulip コミュニティを開設しました"> %}
**Zexium について気軽に話せるコミュニティです。**
開発状況の確認、質問、バグ報告、機能への提案などを、Zexium の開発者やユーザーと交流しながら行えます。[こちらから参加する](https://taisho-guy.zulipchat.com/join/lz2ljlwmnz2xridgihuprspg/)ことができます。

ブラウザからのご参加は勿論、デスクトップ・モバイル向けの [Zulip アプリ](https://zulip.com/apps/)もご利用頂けます。
{% </devlab.details> %}

{% <devlab.details summary="Zexium 0.8 を公開しました"> %}
0.8 では、

- カーブエディタのリファクタリング
- GUI の余白の整理
- マルチウィンドウの挙動を安定化
- SDK の整備
- リポジトリの移管・分割
- コード品質の向上
- 様々なロジックバグの修正
- プレビュー・カメラの拡張（実験的）

等が新たに実装されました。現在、0.9 に向け、

- パッケージ管理機能
- 様々なオブジェクト・エフェクトの修正・拡充
- プラグインリポジトリ・署名検証機構
- プレビュー・カメラの安定化

等に取り組んでおります。今後共、Zexium にご期待下さい。[TODO.md](https://github.com/zexium-org/zexium/blob/main/TODO.md) では今後のロードマップを、[コミット履歴](https://github.com/zexium-org/zexium/commits/main)ではソースコードの更新を追跡頂けます。
{% </devlab.details> %}

## 最近のコミット

<table data-commits data-repo="zexium-org/zexium" data-branch="main" data-limit="3">
<thead><tr><th>日時</th><th>コミットメッセージ</th></tr></thead>
<tbody><tr><td colspan="2">コミット履歴を取得中...</td></tr></tbody>
</table>

[全てのコミット履歴を見る](https://github.com/zexium-org/zexium/commits/main)

## ビルド手順

### Zexium

最新の Zexium（`main` ブランチ）は C++ で実装されています。

```sh
git clone "https://github.com/zexium-org/zexium.git"
cd zexium
git switch main
just prepare
just run
```

実行可能ファイルは `target/release` 以下に生成されます。

### NeoUtl

Zexium の源流となる旧プロジェクトです。

```sh
git clone "https://github.com/zexium-org/zexium.git"
cd zexium
git switch neoutl
cargo xtask build --release
```

実行可能ファイルは `build` 以下に生成されます。

## 採用技術

Zexium は、以下の素晴らしいオープンソースプロジェクトと言語の上に成り立っています。

| 名称 | 概要 | ライセンス |
| --- | --- | --- |
| [Rust](https://www.rust-lang.org/) | 安全性と高パフォーマンスを両立した、現行プロジェクトのメイン実装言語です。 | — |
| [egui](https://www.egui.rs/) | UI/UX の構築に採用されている、ネイティブかつ軽量な GUI ツールキットです。 | GPLv3 / Commercial |
| [wgpu](https://wgpu.rs/) | GPU を最大限に引き出し、クロスプラットフォームで高速なプレビューを支えるグラフィックス API です。 | MIT / Apache-2.0 |
| [Slang](https://shader-slang.org/) | エフェクト等のシェーダ記述に採用されている、Khronos が管理するシェーディング言語・コンパイラです。 | MIT |
| [Shipyard](https://github.com/leudz/shipyard) | データの効率的な管理と高速な処理を支える、Entity Component System (ECS) クレートです。 | MIT / Apache-2.0 |
| [Tokio](https://tokio.rs/) | マルチスレッド環境での非同期処理やイベント駆動制御を司る基盤です。 | MIT |
| [symphonia](https://github.com/pdeljanov/Symphonia) | 純 Rust 実装の音声デコードを担い、gpu-video を補完します。 | MPL-2.0 |
| [FFmpeg](https://ffmpeg.org/) | 動画や音声のデコード、エンコードを司ります。 | GPLv3+ |

## 使用上の注意

This program is free software: you can redistribute it and/or modify it under the terms of the GNU Affero General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License along with this program. If not, see <https://www.gnu.org/licenses/agpl.html>.

<p id="visit-counter">今日: -- / 昨日: -- / 累計: --</p>
