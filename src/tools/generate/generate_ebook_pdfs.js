const fs = require('fs-extra');
const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

const { find_config_files } = require('./shared');

const run_command = async (label, command) => {
  try {
    const { stdout, stderr } = await execAsync(command);
    if (stdout) {
      console.log(`[${label}] stdout: ${stdout}`);
    }
    if (stderr) {
      console.log(`[${label}] stderr: ${stderr}`);
    }
  } catch (error) {
    console.error(`[${label}] failed: ${command}`);
    if (error.stdout) {
      console.error(`[${label}] stdout: ${error.stdout}`);
    }
    if (error.stderr) {
      console.error(`[${label}] stderr: ${error.stderr}`);
    }
    throw error;
  }
};

const generate_ebook_pdfs = async () => {

  let configs = {};
  let ebook_languages = {};

  // Read all the config files
  for (const config_file of await find_config_files()) {
    const re = (process.platform != 'win32')
                  ? /config\/([0-9]*).json/
                  : /config\\([0-9]*).json/;
    const [, year] = config_file.match(re);

    configs[year] = JSON.parse(await fs.readFile(`config/${year}.json`, 'utf8'));
    ebook_languages[year] = configs[year].settings[0].ebook_languages;

  }

  const move = process.platform === 'win32' ? 'move' : 'mv';

  // Generate all the configured ebook pdfs
  for (const year in ebook_languages) {
    console.log('Ebooks configured for', year, ':', ebook_languages[year]);
    for (const language of ebook_languages[year]) {

      // Generate Ebook PDF
      console.log('Generating ebook for', year, language);
      const command = `prince "http://127.0.0.1:8080/${language}/${year}/ebook?print" -o static/pdfs/web_almanac_${year}_${language}.pdf --pdf-profile="PDF/UA-1" --fail-safe`;
      await run_command(`ebook ${year} ${language}`, command);

      // Generate Printer Ebook PDF
      const printer_pdf_file = `static/pdfs/web_almanac_${year}_${language}_print_A5.pdf`;
      const printer_command = `prince "http://127.0.0.1:8080/${language}/${year}/ebook?print&printer" -o ${printer_pdf_file}`;
      await run_command(`printer ${year} ${language}`, printer_command);

      // Generate Printer Cover PDF
      const cover_pdf_file = `static/pdfs/web_almanac_${year}_${language}_cover_A5.pdf`;
      const cover_command = `prince "http://127.0.0.1:8080/${language}/${year}/ebook?cover" -o ${cover_pdf_file}`;
      await run_command(`cover ${year} ${language}`, cover_command);

      const remove_cover_pages = `pdftk ${cover_pdf_file} cat 2-end output ${cover_pdf_file}.tmp && ${move} ${cover_pdf_file}.tmp ${cover_pdf_file}`;
      await run_command(`pdftk ${year} ${language}`, remove_cover_pages);
    }
  }
};

(async () => {
  try {
    await generate_ebook_pdfs();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
})();
