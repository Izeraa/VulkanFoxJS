// Menu do jogo na sintaxe VulkanFoxJS:
// struct com nome e bloco { }, compativel o maximo com C e Rust.
Head titulo() {
    core.id = "titulo"
    core.htmlatt { .text = "VulkanFox - Menu do Jogo" }
    core.styleatt { .fontcolor = "#f9fafb", .fontsize = "4vh" }
}

Main menu() {
    Button btn_jogar() {
        core.htmlatt { .text = "Jogar" }
        core.scriptatt { .onclick = "screen:2" }
    }
    Button btn_config() {
        core.htmlatt { .text = "Configuracoes" }
        core.scriptatt { .onclick = "screen:1" }
    }
    Button btn_fechar() {
        core.htmlatt { .text = "Fechar" }
        core.scriptatt { .onclick = "window:close" }
    }
}
