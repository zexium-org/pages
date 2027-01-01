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
  { title = "GPU による高速プレビュー", description = "自製 GPU API「ngpu」（Vulkan / DirectX 12 / Metal）と Slang シェーダによる、クロスプラットフォームで高速なプレビューを備えます。" },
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

{% <devlab.details summary="開発を再開し、基盤を刷新しました"> %}
2026 年末に開発を再開し、NeoUtl 由来のコードベースを Zexium として全面的に整理しました。GUI は自製クレート「contixion」へ、描画は自製 GPU API「ngpu」と合成・エフェクト層「ephekta」へ移行し、プラグイン ABI も Slang ベースへ刷新しています。現在は 0.8 系の開発版で、まだ一般利用には早い段階です。
{% </devlab.details> %}

{% <devlab.details summary="GUI クレート「contixion」を公開しました"> %}
Zexium はこれまで様々な GUI を採用し検証してきましたが、どの GUI もニーズを満たすことは難しかったため、新しい GUI クレート「[contixion](https://github.com/zexium-org/contixion)」を開発し、公開しました。Zexium 本体と [Madoka Launcher](@/madoka/_index.md) の両方で採用しています。
{% </devlab.details> %}

{% <devlab.details summary="Madoka Launcher が Beutl に対応しました"> %}
[Madoka Launcher](@/madoka/_index.md) は、Zexium だけでなく、AviUtl（ExEdit 0 / 2）、YMM4、Freya NLE、MacUtl、Zerium、SVVM、Beutl のバージョン、複数インスタンス、プラグインを一箇所で管理できる便利なツールです。Beutl ストアや AviUtl2 カタログ等の既存のリポジトリを参照するため、常に最新のプラグインを簡単にダウンロードすることが可能です。
{% </devlab.details> %}

{% <devlab.details summary="Zulip コミュニティを開設しました"> %}
**Zexium について気軽に話せるコミュニティです。**
開発状況の確認、質問、バグ報告、機能への提案などを、Zexium の開発者やユーザーと交流しながら行えます。[こちらから参加する](https://taisho-guy.zulipchat.com/join/lz2ljlwmnz2xridgihuprspg/)ことができます。

ブラウザからのご参加は勿論、デスクトップ・モバイル向けの [Zulip アプリ](https://zulip.com/apps/)もご利用頂けます。
{% </devlab.details> %}

## 最近のコミット

<table data-commits data-repo="zexium-org/zexium" data-branch="main" data-limit="3">
<thead><tr><th>日時</th><th>コミットメッセージ</th></tr></thead>
<tbody><tr><td colspan="2">コミット履歴を取得中...</td></tr></tbody>
</table>

[全てのコミット履歴を見る](https://github.com/zexium-org/zexium/commits/main)

## ビルド手順

Zexium は Rust で実装されています（FFmpeg 連携部のみ C++23）。詳細な環境構築は [CONTRIBUTING.md](https://github.com/zexium-org/zexium/blob/main/CONTRIBUTING.md) を参照して下さい。

```sh
git clone --recursive "https://github.com/zexium-org/zexium.git"
cd zexium
cargo xtask build --release
```

実行可能ファイルは `target/release` 以下に生成されます。開発時の実行は `cargo xtask run`、検査は `just verify` です。

## 採用技術

Zexium は、以下の素晴らしいオープンソースプロジェクトと言語の上に成り立っています。

| 名称 | 概要 | ライセンス |
| --- | --- | --- |
| [Rust](https://www.rust-lang.org/) | 安全性と高パフォーマンスを両立した、メイン実装言語です。 | — |
| [contixion](https://github.com/zexium-org/contixion) | 自製 GUI クレートです。Spectrum デザインシステム準拠のコンポーネントと TCA アーキテクチャを備えます。 | MPL-2.0 |
| [ngpu](https://github.com/zexium-org/ngpu) | 自製 GPU API です。Slang ネイティブの bindless 設計で、Vulkan / DirectX 12 / Metal に対応します。 | MPL-2.0 |
| [ephekta](https://github.com/zexium-org/ephekta) | Zexium と ngpu の間の描画・合成・エフェクト層です。 | MPL-2.0 |
| [Slang](https://shader-slang.org/) | エフェクト等のシェーダ記述に採用されている、Khronos が管理するシェーディング言語・コンパイラです。 | MIT |
| [Shipyard](https://github.com/leudz/shipyard) | データの効率的な管理と高速な処理を支える、Entity Component System (ECS) クレートです。 | MIT / Apache-2.0 |
| [Tokio](https://tokio.rs/) | マルチスレッド環境での非同期処理やイベント駆動制御を司る基盤です。 | MIT |
| [FFmpeg](https://ffmpeg.org/) | 動画や音声のデコード、エンコードを司ります。 | GPLv3+ |

## 使用上の注意

This program is free software: you can redistribute it and/or modify it under the terms of the GNU Affero General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License along with this program. If not, see <https://www.gnu.org/licenses/agpl.html>.

<p id="visit-counter">今日: -- / 昨日: -- / 累計: --</p>
