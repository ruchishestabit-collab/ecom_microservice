"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserEvent = void 0;
var UserEvent;
(function (UserEvent) {
    UserEvent["USER_CREATED"] = "user.created";
    UserEvent["USER_UPDATED"] = "user.updated";
    UserEvent["USER_DELETED"] = "user.deleted";
    UserEvent["EMAIL_VERIFIED"] = "user.email.verified";
    UserEvent["PHONE_VERIFIED"] = "user.phone.verified";
    UserEvent["ADDRESS_ADDED"] = "user.address.added";
    UserEvent["ADDRESS_REMOVED"] = "user.address.removed";
    UserEvent["PREFERENCES_UPDATED"] = "user.preferences.updated";
    UserEvent["STATUS_CHANGED"] = "user.status.changed";
})(UserEvent || (exports.UserEvent = UserEvent = {}));
//# sourceMappingURL=user.events.js.map