(function () {
  'use strict';

  var turndownService = new TurndownService({
    headingStyle: 'atx',
    hr: '* * * * *',
    bulletListMarker: '-',
    codeBlockStyle: 'fenced',
    emDelimiter: '*'
  });

  turndownService.addRule('superscript', {
    filter: 'sup',
    replacement: function (content) {
      return '^' + content + '^';
    }
  });

  turndownService.addRule('subscript', {
    filter: 'sub',
    replacement: function (content) {
      return '~' + content + '~';
    }
  });

  turndownService.addRule('strikethrough', {
    filter: ['del', 's', 'strike'],
    replacement: function (content) {
      return '~~' + content + '~~';
    }
  });

  var intro = document.querySelector('#intro');
  var result = document.querySelector('#result');
  var output = document.querySelector('#output');
  var copy = document.querySelector('#copy');
  var status = document.querySelector('#status');

  function convert(html, text) {
    if (html) {
      return turndownService.turndown(html).trim();
    }

    return text.trim();
  }

  function showMarkdown(markdown) {
    output.value = markdown;
    intro.hidden = true;
    result.hidden = false;
    copy.disabled = !markdown;
    status.textContent = markdown ? 'Converted.' : 'Nothing to convert.';
    output.focus();
    output.select();
  }

  document.addEventListener('paste', function (event) {
    var clipboard = event.clipboardData;
    if (!clipboard) return;

    var html = clipboard.getData('text/html');
    var text = clipboard.getData('text/plain');

    event.preventDefault();
    showMarkdown(convert(html, text));
  });

  copy.addEventListener('click', function () {
    if (!output.value) return;

    function fallbackCopy() {
      output.focus();
      output.select();

      try {
        document.execCommand('copy');
        status.textContent = 'Copied.';
      } catch (error) {
        status.textContent = 'Select and copy from the textarea.';
      }
    }

    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      fallbackCopy();
      return;
    }

    navigator.clipboard.writeText(output.value).then(function () {
      status.textContent = 'Copied.';
    }, fallbackCopy);
  });
})();
