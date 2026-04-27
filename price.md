


const puppeteer = require("puppeteer"); // ─── CONFIG ────────────────────────────────────────────────────────────────── const SEARCH_KEYWORD = "iphone"; // ← change this variable const ROWS_TO_PRINT = 5; // ← how many rows to print from page 1 const BASE_URL = "https://www.amazon.in"; // ───

pasted



<div role="listitem" data-asin="B0FQG1LPVF" data-index="3" data-uuid="825857a7-6971-4940-b930-00bd7eaa8cbc" id="825857a7-6971-4940-b930-00bd7eaa8cbc" data-component-type="s-search-result" class="sg-col-4-of-4 sg-col-20-of-24 s-result-item s-asin sg-col-16-of-20 AdHolder sg-col sg-col-12-of-12 s-widg

pasted



<div id="buyBoxAccordion" data-a-accordion-name="buybox-accordion" class="a-box-group a-accordion a-spacing-large buybox-radio-button-experiment" role="group"> <div id="buyBackAccordionRow" data-buying-option-index="0" class="a-box celwidget" data-a-acc

pasted



<div id="corePriceDisplay_desktop_feature_div" class="celwidget" data-feature-name="corePriceDisplay_desktop" data-csa-c-type="widget" data-csa-c-content-id="corePriceDisplay_desktop" data-csa-c-slot-id="corePriceDisplay_desktop_feature_div" data-csa-c-asin="B0FQG1LPVF" data-csa-c-is-in-initial-acti

pasted


────────────────────────────────────────────────────────────────────────────────

Row 5

  Title  : Apple

  Price  : ₹101190

  Rating : 4.5 out of 5 stars

  URL    : https://www.amazon.in/iPhone-Air-256-GB-Promotion/dp/B0FQFBDQJ1/ref=sr_1_5?dib=eyJ2IjoiMSJ9.FGiauM_6K7nVCpSpRdx0z-jztCrHl2UiBQx5hSRI_RnEfGhOUGCetA-u2fv31jxYu7z5DRuv7BGrc0o8fnvyMOtUiSH_RSEfziDIUqRcIHgm22zvRR7ai4iMn7x6c88R7azMY7HP0rc0iF49PQ4ttANesH3ViQMVDC2rwxzom5YVLnUtC6Fh-7FtoE2wYdKz_Cten7katKXYbvqUop7WQF7MXtDaWEPChtGXZR6aFRM.9mdQATKldiiUDCWX_7BrG1abV0K7J_nE8Ebntd3BC9Y&dib_tag=se&keywords=iphone&qid=1777319069&sr=8-5

────────────────────────────────────────────────────────────────────────────────

❌  Could not find a valid product link. Exiting

not working




Pasted content
16.59 KB •330 lines
•
Formatting may be inconsistent from source

<div id="corePriceDisplay_desktop_feature_div" class="celwidget" data-feature-name="corePriceDisplay_desktop" data-csa-c-type="widget" data-csa-c-content-id="corePriceDisplay_desktop" data-csa-c-slot-id="corePriceDisplay_desktop_feature_div" data-csa-c-asin="B0FQG1LPVF" data-csa-c-is-in-initial-active-row="false" data-csa-c-id="spozli-e5k96n-93qu0y-buryoc" data-cel-widget="corePriceDisplay_desktop_feature_div">
                                                   <style>
    .stp-ppu-adaptive-container {
        display: inline-flex;
        flex-direction: row;
        align-items: flex-end;
        top: 0.8rem;
    }
    .stp-ppu-adaptive-container .pricePerUnit {
        margin-left: 6px;
    }
    /* Override the font of a size small with parent container, currently set to a size-mini.
       This is necessary as basisPrice is hardcoded to use a size small */
    .stp-ppu-adaptive-container .a-size-small.basisPrice {
        font-size: inherit !important;
        line-height: inherit !important;
    }
    .stp-ppu-adaptive-container .a-size-micro.basisPriceLegalMessage {
        margin-left: 2px;
    }
</style>

                                                                                          <style type="text/css">
    .savingPriceOverride {
        color:#CC0C39!important;
        font-weight: 300!important;
    }
    .savingPriceOverrideEdlp {
        color:#565959!important;
        font-weight: 300!important;
    }
    .savingPriceOverrideEdlpExperiment {
        color:#CC0C39!important;
        font-weight: 700!important;
    }
    .savingPriceOverrideEdlpExperimentV2T2 {
        color:#565959!important;
        font-weight: 300!important;
    }
    .savingPriceOverrideEdlpExperimentV2T4 {
        color:#000000!important;
        font-weight: 700!important;
    }
</style>

                                                                                                                                    <div class="a-section a-spacing-none aok-align-center aok-relative apex-core-price-identifier">     <span id="apex-pricetopay-accessibility-label" data-pricetopay-label="{priceToPay}" data-pricetopay-savings-label="{priceToPay} with {savings} percent savings" class="aok-offscreen"> ₹1,34,900.00 </span>                         <span class="a-price aok-align-center reinventPricePriceToPayMargin priceToPay apex-pricetopay-value" data-a-size="l" data-a-color="base"><span class="a-offscreen"> </span><span aria-hidden="true"><span class="a-price-symbol">₹</span><span class="a-price-whole">1,34,900</span></span></span>               <span id="taxInclusiveMessage" class="a-size-mini a-color-base aok-align-center aok-nowrap">  </span>            <div id="priceUnitRufusContainer" class="a-section a-spacing-none aok-relative aok-align-center price-unit-rufus-adaptive-container">             <style>
    .price-unit-rufus-adaptive-container {
        display: inline-flex;
        flex-direction: column;
        align-items: flex-start;
    }
    .price-unit-rufus-adaptive-container .pricePerUnit {
        position: relative;
        top: 0.1rem; /* Vertical alignment with price elements */
    }
    .price-unit-rufus-adaptive-container.horizontal-layout {
        flex-direction: row !important;
    }
    .price-unit-rufus-adaptive-container.horizontal-layout .pricePerUnit {
        margin-right: 8px; /* Standard spacing between elements */
        top: -0.2rem; /* Align with price baseline in horizontal layout */
    }
</style>

    <script type="text/javascript">(function(f) {var _np=(window.P._namespace("priceTrackerIngress"));if(_np.guardFatal){_np.guardFatal(f)(_np);}else{f(_np);}}(function(P) {
        (function() {
        const ORIENTATION_CHANGE_DELAY_MS = 300;
        const DYNAMIC_CSS_CLASS = 'horizontal-layout';

        function adjustPriceUnitRufusLayout() {
            var rufusContainer = document.getElementById('priceUnitRufusContainer');
            if (!rufusContainer) return;

            var priceContainer = rufusContainer.parentElement;
            if (!priceContainer) return;

            var priceToPayElement = priceContainer.querySelector('.priceToPay');
            if (!priceToPayElement) return;

            var priceElementRect = priceToPayElement.getBoundingClientRect();
            var rufusRect = rufusContainer.getBoundingClientRect();

            // If Rufus container top is at or below the price element bottom, it wrapped
            if (rufusRect.top >= priceElementRect.bottom) {
                if (window.ue && window.ue.count) {
                    window.ue.count("rufusPricingOnTheRightIngress:mobile:wrapped", 1);
                }
                rufusContainer.classList.add(DYNAMIC_CSS_CLASS);
            } else {
                rufusContainer.classList.remove(DYNAMIC_CSS_CLASS);
            }
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', adjustPriceUnitRufusLayout);
        } else {
            adjustPriceUnitRufusLayout();
        }

        window.addEventListener('orientationchange', function() {
            setTimeout(adjustPriceUnitRufusLayout, ORIENTATION_CHANGE_DELAY_MS);
        });
    })();
    }));</script> <div class="a-section rufus-ingress-section">                 <style>
      
            .ingress-text {
                font-family: 'Amazon Ember';
                font-style: normal;
                font-weight: 400;
                font-size: 15px;
                line-height: 20px;
                color: #2162A1;
                overflow: hidden;
                text-overflow: ellipsis;
            }
         
    .rufus-ingress-separator-margin {
        margin: 0 5px 0 5px;
    }
    .rufus-ingress-on-the-right-margin {
        top: 0.8rem;
    }
    .horizontal-layout .rufus-ingress-on-the-right-margin {
        top: -0.2rem;
    }
    .contains-ppu .rufus-ingress-on-the-right-margin {
        top: -0.2rem;
    }
    .price-ingress-icon {
        color: #0F1111;
        vertical-align: middle;
        width: 20px;
        height: 20px;
        stroke-width: 2px;
    }
        </style>

  </div>      </div>     </div>                          <style>
        .rufus-ingress-separator-margin {
            margin: 0 5px 0 5px;
        }
        .rufus-ingress-div-block {
            display: inline-block;
        }
        .rufus-ingress-badge .a-button-base {
            border: none;
        }
        .rufus-ingress-badge .a-button-inner {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 24px;
            border: none !important;
        }
        .rufus-ingress-badge .a-button-text {
            font-weight: 400;
            font-size: 12px;
            font-style: normal;
            text-align: center;
            line-height: 16px;
            font-family: var(--rio-font-family-default, 'Amazon Ember', Arial, sans-serif);
        }
          </style>

         <style>
                .rufus-ingress-badge .a-button-inner {
                    background: var(--Base-Color-Blue-95, #E0F3FF) !important;
                    border-radius: 100px;
                }

                .rufus-ingress-badge .a-button-inner:hover {
                    background: #CAE7FF !important;
                }

                .rufus-ingress-badge .a-button-inner:active {
                    background: #A7D9FF !important;
                }

                .rufus-ingress-badge .a-button-text,
                .rufus-ingress-badge:hover .a-button-text,
                .rufus-ingress-badge:active .a-button-text,
                .rufus-ingress-badge .a-button-base:hover .a-button-text,
                .rufus-ingress-badge .a-button-base:active .a-button-text {
                    color: #2162a1 !important;
                }
            </style>
                                                                  <div id="rufus-price-ingress" data-csa-c-type="widget" data-csa-c-slot-id="rufus-price-ingress-dsk" data-csa-c-content-id="rufus-price-ingress-desktop" data-csa-c-nile-action-id="dp_apex_ingress_price_history_bl_invoke_nile_backend_api" data-csa-c-group-id="dp_apex_ingress_price_history_invoke_nile_backend_api" data-csa-c-metric-id="" data-query-text="Price history" data-ingress-position="" data-ref-marker="nl_dpapx_ph" class="rufus-ingress-div-block" data-csa-c-id="542u39-pq8gq9-wrkzgi-8c30ip">

               <style>
    .aok-align-center.price-insights-ingress-desktop-text {
        font-family: 'Amazon Ember';
        font-style: normal;
        font-size: 14px;
        line-height: 20px;
        color: #0F1111;
        vertical-align: middle;
    }
    .aok-align-center.price-insights-ingress-desktop-text.bold {
        font-weight: bold;
    }
    .price-insights-desktop-info-icon {
        color: #0F1111;
        vertical-align: middle;
        width: 13px;
        height: 17px;
    }
</style>
      <span class="a-declarative" data-action="show-rufus-price-ingress" data-show-rufus-price-ingress="{}">      <a class="a-size-base a-link-normal aok-align-center" href="#"> Price history </a>   </span> <script type="text/javascript">(function(f) {var _np=(window.P._namespace("priceTrackerIngress"));if(_np.guardFatal){_np.guardFatal(f)(_np);}else{f(_np);}}(function(P) {
                P.when('A', 'dp-latency-marker').execute(function (A) {
                // ue.rid used to identify unique page load for cases with multiple ingresses on same page
                    var currentPageId = (typeof ue !== 'undefined' && ue.rid) ? ue.rid : '';
                    var treatmentSuffix = "";

                    // Total renders (fires for EVERY ingress rendered)
                    if (window.ue && window.ue.count) {
                        window.ue.count("rufusPricingIngress:desktop:render:counter", 1);
                    }

                    // Deduplication
                    if (!window.rufusPricingIngressPageTracked || window.rufusPricingIngressPageId !== currentPageId) {
                        window.rufusPricingIngressPageTracked = true;
                        window.rufusPricingIngressPageId = currentPageId;

                        // total pages loaded where ingress was called at least once
                        if (window.ue && window.ue.count) {
                            window.ue.count("rufusPricingIngress:desktop:pageLoad:counter", 1);
                        }
                        // Remove with RUFUS_PRICING_DESKTOP_DP_PROMINENT_INGRESS_1363320 cleanup
                        if (window.ue && window.ue.count && treatmentSuffix) {
                            window.ue.count("rufusPricingIngress:desktop:pageLoad:" + treatmentSuffix, 1);
                        }
                    }

                    if (uet) {
                        uet('cf', "rufusPricingIngress:desktop:render:latency", {wb: 1});
                    }

                    // need to ensure clickHandler is only registered once to avoid duplicate link triggers
                    if (!window.rufusPricingIngressClickHandlerRegistered
                            || window.rufusPricingIngressClickHandlerPageId !== currentPageId) {
                        window.rufusPricingIngressClickHandlerRegistered = true;
                        window.rufusPricingIngressClickHandlerPageId = currentPageId;

                        A.declarative('show-rufus-price-ingress', 'click', function(event){
                            event.$event.preventDefault();

                            var clickedElement = event.$target.closest('[data-ingress-position]');
                            var position = clickedElement ? clickedElement.attr('data-ingress-position') : 'unknown';
                            var refMarker = clickedElement ? clickedElement.attr('data-ref-marker') : '';

                            // total clicks
                            if (window.ue && window.ue.count) {
                                window.ue.count("rufusPricingIngress:desktop:click", 1);
                            }

                            if (uet) {
                                uet('bb', "rufusPricingIngress:desktop:clickAction:latency", {wb: 1});
                            }
                            let rufusPriceDomElement = clickedElement ? clickedElement[0] : document.querySelector('[id^="rufus-price-ingress"]');
                            let csaElement = (window.csa && rufusPriceDomElement) ? window.csa('Content', {element: rufusPriceDomElement}) : undefined;
                            let dataset = rufusPriceDomElement?.dataset || {};
                            let ingressQueryText = dataset.queryText || "Price History";

                            if(csaElement) {
                                csaElement(
                                    'mark',
                                    'render-start',
                                    performance.now()
                                );
                            }
                            // Clicks by position
                            if (window.ue && window.ue.count) {
                                window.ue.count("rufusPricingIngress:desktop:click:" + position, 1);
                            }

                            // Clicks by treatment
                            // Remove with RUFUS_PRICING_DESKTOP_DP_PROMINENT_INGRESS_1363320 cleanup
                            if (window.ue && window.ue.count && treatmentSuffix) {
                                window.ue.count("rufusPricingIngress:desktop:click:" + treatmentSuffix, 1);
                            }

                            // unique click per page load (only counts once no matter how often ingress clicked on same page)
                            if (!window.rufusPricingIngressClickTracked || window.rufusPricingIngressClickPageId !== currentPageId) {
                                window.rufusPricingIngressClickTracked = true;
                                window.rufusPricingIngressClickPageId = currentPageId;

                                // can be used to track which position clicked first
                                // can be aggregated to get total pages clicked on
                                if (window.ue && window.ue.count && position) {
                                    window.ue.count("rufusPricingIngress:desktop:uniqueClick:" + position, 1);
                                }
                                // Remove with RUFUS_PRICING_DESKTOP_DP_PROMINENT_INGRESS_1363320 cleanup
                                if (window.ue && window.ue.count && treatmentSuffix) {
                                    window.ue.count("rufusPricingIngress:desktop:uniqueClick:" + treatmentSuffix, 1);
                                }
                            }

                            window.P.when('rufus-handle-stream').execute(
                                function (stream) {
                                    if (stream) {
                                        ue && ue.count && ue.count("RUFUS_DPX_ATF_PRICE_HISTORY_SENT_TO_RUFUS_DESKTOP", 1);
                                        var payload = {
                                            qis: 'NileDPApexPriceHistory',
                                            query: ingressQueryText,
                                            metricName: 'DesktopPriceHistoryDPXIngress'
                                        };
                                        if (refMarker) {
                                            payload.refMarker = refMarker;
                                        }

                                        stream(payload);
                                    }
                                }
                            );

                            if (uex) {
                                uex('ld', "rufusPricingIngress:desktop:clickAction:latency", {wb: 1} );
                            }
                            if(csaElement) {
                                csaElement(
                                    'mark',
                                    'render-end',
                                    performance.now()
                                );
                            }
                        });
                    }
                });
            }));</script>  </div>
      <div class="a-section a-spacing-small aok-align-center">  <span>        <span class="a-size-small aok-align-center basisPriceLegalMessage">                              </span>               </span>      </div>                                         </div>
