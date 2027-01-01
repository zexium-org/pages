+++
title = "We are Zexium."
description = ""

[extra.devlab.home]
layout = "wide"

[[extra.devlab.home.blocks]]
type = "hero"
eyebrow = "「多機能・軽い・使いやすい」を追究する動画編集コミュニティ"
actions = [
  { label = "Madoka Launcher で入手", path = "@/madoka/_index.md" },
  { label = "Zexium とは", path = "@/about/_index.md" },
]

[[extra.devlab.home.blocks]]
type = "features"
id = "why-zexium"
title = "Zexium を選ぶ理由"
items = [
  { title = "直感的で身に染みた操作感", description = "既存の動画編集ソフトウェアの良い部分を吸収した汎用動画編集ソフトです。", path = "@/about/_index.md" },
  { title = "Linux・Windows で動作", description = "macOS も将来的にサポートする予定です。", path = "@/about/_index.md" },
  { title = "GPU による高速プレビュー", description = "自製 GPU API「ngpu」と Slang シェーダによる、クロスプラットフォームで高速なプレビューを備えます。", path = "@/about/_index.md" },
  { title = "オープンソース", description = "AGPL-3.0-or-later で公開。Rust 及び C 向けの SDK と Slang シェーダで拡張できます。", path = "https://github.com/zexium-org/zexium" },
]

[[extra.devlab.home.blocks]]
type = "features"
id = "why-madoka"
title = "Madoka Launcher を選ぶ理由"
items = [
  { title = "一箇所で管理", description = "複数の動画編集ソフトのバージョン、複数インスタンス、プラグインをまとめて管理します。AviUtl、YMM4、Beutl も一緒に管理できます。", path = "@/madoka/_index.md" },
  { title = "常に最新のプラグイン", description = "既存のプラグインリポジトリを参照し、独自のデータベースを持たないため、最新への追従が容易です。", path = "@/madoka/_index.md" },
  { title = "Windows 以外にも対応", description = "Windows 以外の環境でも快適に管理ツールが動作します。", path = "@/madoka/_index.md" },
  { title = "広告・トラッキングなし", description = "広告やトラッキング等は一切ありません。有志による非営利チームが開発しています。", path = "@/madoka/_index.md" },
]

[[extra.devlab.home.blocks]]
type = "workflow"
id = "start"
title = "はじめ方"
items = [
  { title = "Madoka Launcher をダウンロード", description = "お使いの OS に合わせた最新版を入手します。", path = "@/madoka/_index.md" },
  { title = "動画編集ソフトを選ぶ", description = "バージョンを選んでインストールし、実行環境（インスタンス）を作成します。" },
  { title = "プラグインを追加", description = "既存のリポジトリから、最新のプラグインをインストール・更新します。" },
]

[[extra.devlab.home.blocks]]
type = "content"

[[extra.devlab.home.blocks]]
type = "cta"
title = "Madoka Launcher をダウンロード"
description = "Windows・macOS・Linux に対応しています。"
actions = [
  { label = "ダウンロード", path = "@/madoka/_index.md" },
  { label = "Zexium について", path = "@/about/_index.md" },
]
+++

## 開発理念

{% <devlab.cards> %}
{% <devlab.card title="慣れた操作感を、オープンな基盤で"> %}
多くの編集者が慣れた操作感を継承しつつ、ソースコードを AGPL で公開します。
{% </devlab.card> %}
{% <devlab.card title="既存の資産を尊重する"> %}
独自のデータベースを持たず、既存のプラグインリポジトリを参照します。
{% </devlab.card> %}
{% <devlab.card title="利用者を追跡しない"> %}
広告やトラッキング等は一切ありません。
{% </devlab.card> %}
{% <devlab.card title="独立した非公式プロジェクト"> %}
有志による非営利チームが開発しています。
{% </devlab.card> %}
{% </devlab.cards> %}

## リンク

{% <devlab.cards> %}
{% <devlab.card title="Madoka Launcher" href="@/madoka/_index.md"> %}
ダウンロードと対応ソフトの一覧。
{% </devlab.card> %}
{% <devlab.card title="Zexium について" href="@/about/_index.md"> %}
インフォメーション、ダウンロード、ビルド手順、採用技術。
{% </devlab.card> %}
{% <devlab.card title="Wiki" href="@/wiki/_index.md"> %}
Zexium と Madoka Launcher のドキュメント。
{% </devlab.card> %}
{% <devlab.card title="GitHub" href="https://github.com/zexium-org/zexium"> %}
Zexium のソースコードと Issue。
{% </devlab.card> %}
{% <devlab.card title="Zulip コミュニティ" href="https://taisho-guy.zulipchat.com/join/lz2ljlwmnz2xridgihuprspg/"> %}
開発状況の確認、質問、バグ報告、提案。
{% </devlab.card> %}
{% </devlab.cards> %}
