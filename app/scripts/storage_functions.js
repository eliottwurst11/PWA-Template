const STORE_KEY = "do.data.v1";

/**
 * Load data that was saved as JSON
 * @returns 
 */
function load() 
{
  try 
  {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : { lists: [] };
  } 
  catch (e) 
  {
    console.warn("Could not load data", e);
    return { lists: [] };
  }
}

/**
 * Save JSON data
 * @param data : JSON in any format
 */
function save(data) 
{
  try 
  {
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
  } 
  catch (e) 
  {
    console.warn("Could not save data", e);
  }
}