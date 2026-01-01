import { environment } from "../../environments";

export class APIs {
    static PATH = "/";
    static BASE_URL = "home";
    static LOGIN_URL = "login";
    static API_URL = "/api";
    static baseUrl = environment.apiBaseUrl

    static GET_APPROVED_OUTAGE_LIST: string =
        this.PATH + this.BASE_URL + "/getAllApprovedOutages";

        static LOGIN_ENDPOINT: string =
         this.API_URL + "/login";

         static WISHLIST_COUNT: string =
  
        this.baseUrl+ this.API_URL + "/products/getWishListCount"

}