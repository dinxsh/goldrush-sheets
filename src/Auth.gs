/**
 * Authentication and settings management.
 * Stores API key in encrypted user properties.
 */
class Auth {
  static getAPIKey() {
    var props = PropertiesService.getUserProperties();
    return props.getProperty("GR_API_KEY");
  }

  static setAPIKey(key) {
    var props = PropertiesService.getUserProperties();
    props.setProperty("GR_API_KEY", key);
    Logger.log("API key updated.");
  }

  static hasAPIKey() {
    return !!this.getAPIKey();
  }

  static getClient() {
    var key = this.getAPIKey();
    if (!key) {
      throw new Error("No API key found. Go to Extensions > GoldRush Sheets > Settings to configure.");
    }
    return new GRClient(key);
  }

  static clearAPIKey() {
    var props = PropertiesService.getUserProperties();
    props.deleteProperty("GR_API_KEY");
    Logger.log("API key cleared.");
  }
}
