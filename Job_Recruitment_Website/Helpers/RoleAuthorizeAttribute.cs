using System;
using System.Linq;
using System.Text;
using System.Web;
using System.Web.Mvc;

namespace Job_Recruitment_Website.Helpers
{
    public class RoleAuthorizeAttribute : ActionFilterAttribute
    {
        private readonly string[] _roles;

        public RoleAuthorizeAttribute(params string[] roles)
        {
            _roles = roles;
        }

        public override void OnActionExecuting(ActionExecutingContext ctx)
        {
            var session = ctx.HttpContext.Session;
            var role = session != null ? session["Role"] as string : null;

            if (session == null || session["UserId"] == null || string.IsNullOrEmpty(role))
            {
                string rawUrl = ctx.HttpContext.Request != null ? ctx.HttpContext.Request.RawUrl : "";
                string loginUrl = "~/Account/Login";
                if (!string.IsNullOrEmpty(rawUrl))
                {
                    loginUrl += "?returnUrl=" + HttpUtility.UrlEncode(rawUrl);
                }
                ctx.Result = new RedirectResult(loginUrl);
                return;
            }

            if (_roles != null && _roles.Length > 0 && !_roles.Contains(role))
            {
                string roleDisplay = role == "Recruiter" ? "Employer" : role;
                string requiredDisplay = string.Join(", ", _roles.Select(r => r == "Recruiter" ? "Employer" : r));

                ctx.Result = ForbiddenResult(
                    ctx.HttpContext.Response,
                    "Tài khoản hiện tại của bạn có vai trò <strong>" + HttpUtility.HtmlEncode(roleDisplay) + "</strong>, không được phép truy cập chức năng dành riêng cho vai trò <strong>" + HttpUtility.HtmlEncode(requiredDisplay) + "</strong>."
                );
            }
        }

        // Hàm dùng chung trả về trang cảnh báo 403 Forbidden rõ nét cho TC17, TC23, TC24, TC30
        public static ActionResult ForbiddenResult(HttpResponseBase response, string message, string backUrl = "/Jobs/Index")
        {
            if (response != null)
            {
                response.StatusCode = 403;
                response.TrySkipIisCustomErrors = true;
            }

            string html =
                "<!DOCTYPE html><html lang='vi'><head><meta charset='utf-8'/><meta name='viewport' content='width=device-width,initial-scale=1'/><title>403 Forbidden - Từ chối truy cập</title></head>" +
                "<body style='font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;background:#F8FAFC;color:#0F172A;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:20px;box-sizing:border-box;'>" +
                "<div style='background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;padding:32px 36px;max-width:520px;width:100%;text-align:center;box-shadow:0 2px 8px rgba(15,23,42,0.05);'>" +
                "<div style='display:inline-block;font-size:12px;font-weight:600;color:#991B1B;background:#FEF2F2;border:1px solid #FEE2E2;padding:4px 12px;border-radius:999px;margin-bottom:14px;'>403 Forbidden</div>" +
                "<h2 style='color:#0F172A;font-size:20px;font-weight:700;margin:0 0 10px;letter-spacing:-0.02em;'>Truy cập bị từ chối</h2>" +
                "<p style='color:#475569;font-size:14px;line-height:1.65;margin:0 0 24px;'>" + message + "</p>" +
                "<a href='" + backUrl + "' style='display:inline-block;background:#0F172A;color:#FFFFFF;text-decoration:none;font-size:14px;font-weight:500;padding:10px 22px;border-radius:8px;'>Quay về trang an toàn</a>" +
                "</div></body></html>";

            return new ContentResult
            {
                Content = html,
                ContentType = "text/html",
                ContentEncoding = Encoding.UTF8
            };
        }
    }
}