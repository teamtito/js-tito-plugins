(function () {
  console.info("[tito][linkedin]", "plugin loaded");
  if (!window.lintrk)
    console.info(
      "[tito][linkedin]",
      "unable to detect linkedin object i.e. window.lintrk",
    );

  tito("on:registration:started", function (registration) {
    console.info(
      "[tito][linkedin]",
      "tracking registration started",
      registration,
    );

    var checkoutStartedConversionId =
      window.tito?.config?.linkedin?.checkout_started_conversion_id;

    if (window.lintrk && checkoutStartedConversionId) {
      window.lintrk("track", { conversion_id: checkoutStartedConversionId });
      console.info(
        "[tito][linkedin]",
        "tracked InitiateCheckout with conversion_id:",
        checkoutStartedConversionId,
      );
    }
  });

  tito("on:registration:finished", function (registration) {
    console.info(
      "[tito][linkedin]",
      "tracking registration finished",
      registration,
    );

    var purchaseConversionId =
      window.tito?.config?.linkedin?.purchase_conversion_id;

    if (window.lintrk && purchaseConversionId) {
      window.lintrk("track", { conversion_id: purchaseConversionId });
      console.info(
        "[tito][linkedin]",
        "tracked Purchase with conversion_id:",
        purchaseConversionId,
      );
    }
  });
})();
