# Giziroku

議事録を日付ごとに公開する GitHub Pages サイトです(Jekyll)。

公開先: https://k-masahiro116.github.io/Giziroku/

## 議事録を追加する

```sh
cp templates/minutes.md _posts/2026-12-19-teirei.md   # 日付と名前を変える
```

内容を書いて `main` に push すると、トップページに新しい順で並びます。

## 公開設定(初回のみ)

GitHub の Settings → Pages で、Source を「Deploy from a branch」、Branch を `main` / `/ (root)` にします。

## ローカルで確認する(任意)

Ruby 3 以上が必要です。macOS 標準の Ruby 2.6 では動きません(`brew install ruby` などで用意します)。

```sh
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve
```

http://localhost:4000/Giziroku/ を開きます。
