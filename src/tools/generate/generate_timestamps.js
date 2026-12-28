const fs = require('fs-extra');
const {
  find_markdown_files,
  find_content_page_files,
  find_asset_files
} = require('./shared');
const crypto = require('crypto');

const path = "config/last_updated.json";

let file_dates = {};

let now = "";

const check_and_update_date = (file, hash, size) => {

  file = file
    .replace(/\\/g, '/')
    .replace(/content\/(.*)\/([0-9]*)\/(.*)\.md$/, "$1/$2/chapters/$3.html");

  if (file_dates[file]) {

    if (file_dates[file].hash !== hash) {
      console.log("Updating existing date for: " + file + " to " + now);
      file_dates[file].hash = hash;
      file_dates[file].date_modified = now;
      if (size) file_dates[file].size = size;
      return;
    }

    // No update to be done
    return;
  }

  console.log("Adding new date for: " + file + " to " + now);
  if (size) {
    file_dates[file] = {
      "date_published": now,
      "date_modified": now,
      "hash": hash,
      "size": size
    };
  } else {
    file_dates[file] = {
      "date_published": now,
      "date_modified": now,
      "hash": hash
    };
  }

}

const get_chapter_dates = async () => {

  for (const file of await find_markdown_files()) {

    // Read the content of the file
    let content = await fs.readFile(file, 'utf-8');
    let hash = crypto.createHash('md5').update(content).digest("hex");
    check_and_update_date(file, hash, null);

  }
};

const get_content_pages_dates = async () => {

  for (const file of await find_content_page_files()) {

    let content = await fs.readFile(file, 'utf-8');
    let hash = crypto.createHash('md5').update(content).digest("hex");
    const key = file
      .replace(/\\/g, '/')
      .replace(/^astro\/content-pages\//, '')
      .replace(/\.md$/, '.html');
    check_and_update_date(key, hash, null);

  }
};

const get_asset_file_dates = async () => {

  for (const file of await find_asset_files()) {

    // Read the content of the file
    let content = await fs.readFile(file, 'utf-8');
    let hash = crypto.createHash('md5').update(content).digest("hex");
    let size = null;
    if (file.endsWith('.pdf')) {
      size = Math.round(fs.statSync(file).size / (1024*1024));
    }
    check_and_update_date('/' + file.replace(/\\/g, '/'), hash, size);

  }
};

const write_files_dates_file = async () => {

  // Sort order is not guaranteed, so let's sort just to make sure no meaningless changes
  var sorted_dates = {};
  Object.keys(file_dates).sort().forEach(function(key) {
    sorted_dates[key] = file_dates[key];
  });
  file_dates = sorted_dates;

  console.log("Writing file");

  try {
    await fs.writeFile(path, JSON.stringify(file_dates, null, 2) + '\n');
  } catch(err) {
    console.error('  Failed to generate file' + err);
  }
}

const generate_timestamps = async () => {

  now = new Date(Date.now());
  now = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())).toISOString();
  if (fs.existsSync(path)) {
    file_dates = JSON.parse(await fs.readFile(path, 'utf8'));
  }

  await get_chapter_dates();
  await get_content_pages_dates();
  await get_asset_file_dates();
  await write_files_dates_file();

}

(async () => {
  try {
    await generate_timestamps();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
})();

