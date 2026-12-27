/*
 * @Author: Amirhossein Hosseinpour <https://amirhp.com>
 * @Last modified by: amirhp-com <its@amirhp.com>
 * @Last modified time: 2025/08/04 18:45:15
 */
jQuery.noConflict();
(function ($) {
  $(function () {
    function show_toast(data = "Sample Toast!", bg = "", delay = 7000) {
      if (!$("toast").length) {
        $(document.body).append($("<toast>"));
      } else {
        $("toast").removeClass("active");
      }
      setTimeout(function () {
        $("toast")
          .css("--toast-bg", bg)
          .html(data)
          .stop()
          .addClass("active")
          .delay(delay)
          .queue(function () {
            $(this).removeClass("active").dequeue().off("click tap");
          })
          .on("click tap", function (e) {
            e.preventDefault();
            $(this).stop().removeClass("active");
          });
      }, 200);
    }
    var $success_color = "rgba(21, 139, 2, 0.8)";
    var $error_color = "rgba(139, 2, 2, 0.8)";
    var $info_color = "rgba(2, 133, 139, 0.8)";
    if (!$("toast").length) {
      $(document.body).append("<toast style='--toast-bg: rgba(139, 2, 2, 0.8);'>toast</toast>");
      setTimeout(function () { $("toast").empty(); }, 100);
    }
    var otp_field_selector = ".gfield--type-otp, .gfield--input-type-otp";
    var gated_forms = {};
    function get_otp_field($btn) {
      return $("#" + $btn.data("mobile-field").replace(/_[^_]*$/, "_" + $btn.data("field-id")));
    }
    function same_form_page($a, $b) {
      return $a.closest(".gform_page").get(0) === $b.closest(".gform_page").get(0);
    }
    function get_current_page($form) {
      var $page = $form.find(".gform_page").filter(":visible").first();
      return $page.length ? $page : $form;
    }
    // Lock the submit button only while the current page shows an OTP field that needs a code.
    function gate_submit(form_id) {
      var $form = $("#gform_" + form_id);
      var needs_code = get_current_page($form).find(otp_field_selector).filter(function () {
        return $(this).attr("data-conditional-logic") !== "hidden";
      }).length > 0;
      if (needs_code !== gated_forms[form_id]) {
        gated_forms[form_id] = needs_code;
        $("#gform_submit_button_" + form_id).prop("disabled", needs_code);
      }
    }
    function place_otp_btn() {
      $(".send-otp-btn").each(function (i, x) {
        var me = $(this);
        var mobileField = $("#"+me.data("mobile-field"));
        // The button sits next to the receiver field only when both are on the same form page.
        if (mobileField.length && same_form_page(mobileField, get_otp_field(me))) {
          mobileField.find(".ginput_container").addClass("has-otp-btn-wrapper").append(me);
        }
      });
    }
    place_otp_btn();

    $(document).on('gform_page_loaded', function(event, form_id, current_page){
      place_otp_btn();
      // Keep the field visible when it still holds the send button (receiver is on another page).
      $("#gform_" + form_id + " .hide-otp-field").not(":has(.send-otp-btn)").hide();
      gated_forms[form_id] = false;
      gate_submit(form_id);
    });
    $(document).on('gform_post_conditional_logic', function(event, form_id){
      if (form_id in gated_forms) { gate_submit(form_id); }
    });

    var persianNumbers = [/۰/g, /۱/g, /۲/g, /۳/g, /۴/g, /۵/g, /۶/g, /۷/g, /۸/g, /۹/g], arabicNumbers  = [/٠/g, /١/g, /٢/g, /٣/g, /٤/g, /٥/g, /٦/g, /٧/g, /٨/g, /٩/g],
    toEnglishNumber = function (str){ if(typeof str === 'string') { for(var i=0; i<10; i++) { str = str.replace(persianNumbers[i], i).replace(arabicNumbers[i], i); } } return str; };

    $(document).on('keyup', '.otp-input', function(e) {
      var val = toEnglishNumber($(this).val())
      $(this).val(val)
      if (e.key === "Backspace" && !$(this).val()) {
        const prev = $(this).prev(".otp-input");
        if (prev.length) { prev.val("").focus(); }
      }
   });
    $(document).on("input", ".otp-input", function (e) {
      const $this = $(this);
      var val = toEnglishNumber($this.val()).replace(/\D/g, "");
      if (val.length > 0) {
        $this.val(val[0]);
        const next = $this.next(".otp-input");
        if (next.length) { next.focus(); }
        else {
          const $form = $this.parents("form");
          $form.find(".gform_button.button[type='submit']").prop("disabled", false);
          // Go to the next page when there is one, submit only from the last page.
          get_current_page($form).find(".gform_next_button, .gform_button.button[type='submit']").filter(":visible").first().click();
        }
      }
    });
    $(document).on("click", ".send-otp-btn", function () {
      const $btn = $(this);
      const formId = $btn.parents("form").data("formid");
      $btn.parents("form").find(otp_field_selector).not(":has(.send-otp-btn)").hide();
      $btn.parents("form").find(otp_field_selector).find(".validation_message").empty();
      const fieldId = $btn.data("field-id");
      const $mobileField = $btn.parents("form").find($btn.data("mobile"));
      const otpType = $btn.data("otp_type") || "mobile";
      if (!fieldId) { show_toast(gravity_otp_verification_vars.err_field_id, $error_color); return; }
      if (!formId) { show_toast(gravity_otp_verification_vars.err_form_id, $error_color); return; }
      if (!$mobileField.length) { show_toast(gravity_otp_verification_vars.err_mobile_field, $error_color); return; }
      const phone = $mobileField.val();
      if (!phone && otpType == "mobile") { show_toast(gravity_otp_verification_vars.err_mobile_empty, $error_color); return; }
      if (!phone && otpType == "email") { show_toast(gravity_otp_verification_vars.err_email_empty, $error_color); return; }
      $btn.prop("disabled", true);
      $("#" + $btn.data("mobile-field").replace("field_", "validation_message_")).empty();

      show_toast(gravity_otp_verification_vars.wait, $info_color, 60000);
      $.ajax({ url: gravity_otp_verification_vars.ajax_url, type: "POST", data: {
          action: "send_otp",
          nonce: gravity_otp_verification_vars.nonce,
          page_id: gravity_otp_verification_vars.page_id,
          phone: phone,
          type: otpType,
          form_id: formId,
          field_id: fieldId,
        },
        success: function (response) {
          if (response.success) {
            const $timer = $btn;
            let timeLeft = response.data.timer;
            show_toast(response.data.message, $success_color);
            $("#gform_submit_button_"+formId).prop("disabled", false);
            $btn.parents("form").find(otp_field_selector).slideDown("slow");
            const timer = setInterval(() => {
              $timer.text(gravity_otp_verification_vars.wait_btn.replace("%d", timeLeft));
              timeLeft--;
              if (timeLeft < 0) {
                clearInterval(timer);
                $btn.text(gravity_otp_verification_vars.resend_btn).prop("disabled", false);
              }
            }, 1000);
          } else {
            show_toast(response.data.message, $error_color);
            $btn.prop("disabled", false);
          }
        },
        error: function (xhr, status, error) {
          show_toast(error, $error_color);
          $btn.prop("disabled", false);
        },
      });
    });
  });
})(jQuery);