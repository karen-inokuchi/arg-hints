const hintData = [
    {
        title: "ヒント①",
        children: [
            {
                title: "何から始めたらいいのかわからない",
                answer: "パスワードなどが入力できる場所がないか探してみましょう。"
            },
            {
                title: "パスワードがわからない",
                answer: "新着情報にパスワードに関する記事がないですか？"
            },
            {
                title: "パスワードに必要な情報がどこかわからない",
                answer: "ある画像に注目してみましょう。重要な情報が写り込んでいるかも。"
            },
            {
                title: "答え",
                answer: "HIRANO_0202\n新着情報にパスワードの例が書いてあるので、記入方法はそれを参照しましょう。また、職員ブログに平野という職員の誕生日が写り込んでいます。"
            }
        ]
    },

    {
        title: "ヒント②",
        children: [
            { title: "どこから進めるのかわからない", answer: "ダイレクトメッセージを見てみましょう。謎の組織からのメッセージがありませんか？" },
            { title: "ロック解除システムのID/解除番号がわからない", answer: "メモ画像を参照しましょう。盗まれた作品は何だったでしょうか？" },
            { title: "ID/解除番号が一致しない", answer: "誕生日とは、誰の誕生日でしょうか。" },
            { title: "答え", answer: "ID：0929(カラヴァッジョの誕生日)/解除番号：j1607(『ユディトとホロフェルネス』の頭文字と制作年)" }
        ]
    },

    {
        title: "ヒント③",
        children: [
            { title: "入力欄に何を書けばいいのかわからない", answer: "これまでのアクセスログを見てみましょう。" },
            { title: "アクセスログが何を表しているかわからない", answer: "カラヴァッジョの生涯を辿ってみましょう" },
            { title: "答え", answer: "ナポリ\nログはカラヴァッジョが生涯で渡った地を順に辿っています。ナポリは彼が没した地です。" }
        ]
    }
];

const tree = document.getElementById("hint-tree");

hintData.forEach((parent, index) => {

    const parentNode = document.createElement("div");
    parentNode.className = "hint-parent";

    parentNode.innerHTML = `
        <button class="hint-parent-button">
            ${parent.title}
        </button>

        <div class="hint-children">
            ${parent.children.map(child => `
                <div class="hint-child">
                    <button class="hint-child-button">
                        ${child.title}
                    </button>

                    <div class="hint-answer">
                        <p>${child.answer}</p>
                    </div>
                </div>
            `).join("")}
        </div>
    `;

    tree.appendChild(parentNode);
});

// 親要素の開閉
document.querySelectorAll(".hint-parent-button").forEach(button => {
    button.addEventListener("click", () => {
        button.nextElementSibling.classList.toggle("open");
    });
});

// 子要素の開閉
document.querySelectorAll(".hint-child-button").forEach(button => {
    button.addEventListener("click", () => {
        button.nextElementSibling.classList.toggle("open");
    });
});