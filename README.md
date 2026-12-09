# NINJA BINGO 抽選機（Vercel + Firebase）

## 使い方
- 参加者（配布紙のQR）: `https://あなたのURL/`（閲覧専用・ログイン不要）
- 運営: `https://あなたのURL/#host` → パスワードを入力すると抽選・リセット・演出設定・おめでとう演出が使えます

## セットアップ
1. Firebase コンソールでプロジェクト作成 → 「Firestore Database」を作成（本番モード）
2. 「Authentication」→ ログイン方法で「メール/パスワード」を有効化 → ユーザーを追加
   - メール: `host@ninja-bingo.example`（config.js の hostEmail と同じ。実在しなくてOK）
   - パスワード: 運営だけが知る文字列（6文字以上）
3. プロジェクトの設定 → 「ウェブアプリ」を追加 → 表示される apiKey / authDomain / projectId / appId を `config.js` に貼る
4. Firestore →「ルール」に `firestore.rules` の中身を貼って公開（hostEmail を変えた場合はルール側も同じにする）
5. このフォルダを GitHub に push → Vercel で Import（ビルド設定は不要・Framework は Other）
6. 公開URLをQRコードにして配布紙へ。本番前に運営端末で #host を開き、別のスマホで同期とお祝いを確認

## 補足
- 参加者は読み取り専用。書き込みはルールにより運営アカウントだけが可能です。
- config.js が空のままだと、その端末だけで動く試用モードになります。
- ルームIDを変えると、まっさらな状態で始められます（config.js の roomId）。
