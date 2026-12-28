const fs = require('fs-extra');
const recursive = require('recursive-readdir');

const find_markdown_files = async () => {
  const filter = (file, stats) => {
    const isMd = file && file.endsWith('.md');
    const isDirectory = stats && stats.isDirectory();

    return !isMd && !isDirectory;
  };

  return await recursive('content', [filter]);
};

const find_content_page_files = async () => {
  const dir = 'astro/content-pages';
  if (!(await fs.pathExists(dir))) {
    return [];
  }

  const filter = (file, stats) => {
    const isMd = file && file.endsWith('.md');
    const isDirectory = stats && stats.isDirectory();

    return !isMd && !isDirectory;
  };

  return await recursive(dir, [filter]);
};

const find_asset_files = async () => {
  const filter = (file, stats) => {
    const normalized = file ? file.replace(/\\/g, '/') : '';
    if (normalized === 'static/html' || normalized.startsWith('static/html/')) {
      return true;
    }

    const isJS = file && file.endsWith('.js');
    const isCSS = file && file.endsWith('.css');
    const isPDF = file && file.endsWith('.pdf');
    const isDirectory = stats && stats.isDirectory();

    return !isJS && !isCSS && !isPDF && !isDirectory;
  };

  return await recursive('static', [filter]);
};

const find_config_files = async () => {
  const filter = (file) => {
    const isJSON = file && file.search(/[0-9]{4}.json$/) != -1

    return !isJSON;
  };

  return await recursive('config', [filter]);
};

function get_yearly_contributors(year) {
  const contributorsData = JSON.parse(fs.readFileSync('config/contributors.json', 'utf8'));
  const yearlyContributors = {};

  for (const contributorKey in contributorsData) {
    const yearContributions = contributorsData[contributorKey].teams[year];
    if (typeof yearContributions == "object") {
      yearlyContributors[contributorKey] = { ...contributorsData[contributorKey] }
      yearlyContributors[contributorKey].teams = yearContributions;
    }
  }

  return yearlyContributors;
}

const get_yearly_configs = async () => {

  let configs = {};

  for (const config_file of await find_config_files()) {
    const re = (process.platform != 'win32')
                  ? /config\/([0-9]*).json/
                  : /config\\([0-9]*).json/;
    const [, year] = config_file.match(re);

    configs[year] = JSON.parse(await fs.readFile(`config/${year}.json`, 'utf8'));

    configs[year]["contributors"] = get_yearly_contributors(year);

  }
  return configs;
};

const size_of = async (path) => {
  let b = (await fs.stat(path)).size;

  let u = 0,
    s = 1024;
  while (b >= s || -b >= s) {
    b /= s;
    u++;
  }
  let size = (u ? b.toFixed(1) + ' ' : b) + ' KMGTPEZY'[u] + 'B';

  console.log(` - Output file size: ${size}`);
};

const parse_array = (array_as_string) => {
  return (array_as_string == "[]" ? null : array_as_string
    .substring(1, array_as_string.length - 1)
    .split(',')
    .map((value) => value.trim()));
};

module.exports = {
  find_markdown_files,
  find_content_page_files,
  find_asset_files,
  find_config_files,
  get_yearly_configs,
  size_of,
  parse_array
};
