import Text "mo:core/Text";

actor {
  public type ContactForm = {
    name : Text;
    email : Text;
    message : Text;
  };

  public type CompanyContactInfo = {
    mobile : Text;
    landline : Text;
    website : Text;
    email : Text;
  };

  public query ({ caller }) func getCompanyContactInfo() : async CompanyContactInfo {
    {
      mobile = "0408 721 114";
      landline = "07-3277-8955";
      website = "www.actionplanthire.com.au";
      email = "laurence@actionmachineryhire.com.au";
    };
  };
};
