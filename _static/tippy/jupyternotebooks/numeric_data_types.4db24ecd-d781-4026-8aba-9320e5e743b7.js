selector_to_html = {"a[href=\"#numeric-data-types\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Numeric Data Types<a class=\"headerlink\" href=\"#numeric-data-types\" title=\"Permalink to this heading\">#</a></h1><p>Now try:</p>", "a[href=\"glossary.html#term-Numeric-Data-Type\"]": "<dt id=\"term-Numeric-Data-Type\">Numeric Data Type</dt><dd><p>The data types for numeric values - each represents a different type of number to different levels of precision. Includes <code class=\"docutils literal notranslate\"><span class=\"pre\">int</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">float</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">double</span></code>. Some data types require additional specficiers, see the <a class=\"reference external\" href=\"https://en.cppreference.com/w/cpp/language/types.html\">C++ Reference - Data Types</a></p></dd>", "a[href=\"glossary.html#term-Char-Type\"]": "<dt id=\"term-Char-Type\">Char Type</dt><dd><p>Type for representing individual characters. Character literals are enclosed by <code class=\"docutils literal notranslate\"><span class=\"pre\">'</span> <span class=\"pre\">'</span></code>. Also an integer type - each character has an associate integer value.</p></dd>", "a[href=\"glossary.html#term-Integer-type\"]": "<dt id=\"term-Integer-type\">Integer type</dt><dd><p>Type for integer values (whole numbers - all both positive and negative and zero). Maybe preceded by one or two modifiers - <code class=\"docutils literal notranslate\"><span class=\"pre\">signed</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">unsigned</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">short</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">long,</span> </code>long long<code class=\"docutils literal notranslate\"><span class=\"pre\">.</span> <span class=\"pre\">The</span> <span class=\"pre\">modifiers</span> <span class=\"pre\">may</span> <span class=\"pre\">be</span> <span class=\"pre\">used</span> <span class=\"pre\">on</span> <span class=\"pre\">their</span> <span class=\"pre\">own,</span> <span class=\"pre\">and</span> <span class=\"pre\">int</span> <span class=\"pre\">is</span> <span class=\"pre\">implied;</span> <span class=\"pre\">but</span> </code>signed<code class=\"docutils literal notranslate\"><span class=\"pre\">and</span></code>unsigned<code class=\"docutils literal notranslate\"><span class=\"pre\">may</span> <span class=\"pre\">also</span> <span class=\"pre\">precede</span></code>char.</p></dd>", "a[href=\"glossary.html#term-Floating-Point-Numbers\"]": "<dt id=\"term-Floating-Point-Numbers\">Floating Point Numbers</dt><dd><p>Numbers with a decimal point. Represented in code by the addition of <code class=\"docutils literal notranslate\"><span class=\"pre\">.0</span></code> to whole numbers.</p></dd>"}
skip_classes = ["headerlink", "sd-stretched-link"]

window.onload = function () {
    for (const [select, tip_html] of Object.entries(selector_to_html)) {
        const links = document.querySelectorAll(` ${select}`);
        for (const link of links) {
            if (skip_classes.some(c => link.classList.contains(c))) {
                continue;
            }

            tippy(link, {
                content: tip_html,
                allowHTML: true,
                arrow: true,
                placement: 'auto-start', maxWidth: 500, interactive: false, theme: 'material', duration: [200, 100], delay: [200, 0],

            });
        };
    };
    console.log("tippy tips loaded!");
};
