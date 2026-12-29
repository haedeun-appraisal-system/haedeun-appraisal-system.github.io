(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["accounting/list.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "accounting/list.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "accounting/list.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "accounting/list.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
env.getTemplate("parts.html", false, "accounting/list.html", false, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
t_10.getExported(context.getVariables(), frame, function(t_12,t_10) {
if(t_12) { cb(t_12); return; }
context.setVariable("a", t_10);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 145;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><div><h1>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "title"), env.opts.autoescape);
output += "</h1><p>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "desc"), env.opts.autoescape);
output += "</p></div>";
output += runtime.suppressValue((lineno = 0, colno = 234, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"scope"), "a[\"scope\"]", context, [runtime.contextOrFrameLookup(context, frame, "meta"),runtime.contextOrFrameLookup(context, frame, "can"),runtime.contextOrFrameLookup(context, frame, "url_with")])), env.opts.autoescape);
output += "</div>\n";
output += runtime.suppressValue((lineno = 1, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"filter"), "a[\"filter\"]", context, [runtime.contextOrFrameLookup(context, frame, "meta"),runtime.contextOrFrameLookup(context, frame, "q")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 1, colno = 33, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"stats"), "a[\"stats\"]", context, [runtime.contextOrFrameLookup(context, frame, "t"),runtime.contextOrFrameLookup(context, frame, "meta")])), env.opts.autoescape);
output += "\n";
if(runtime.contextOrFrameLookup(context, frame, "groups")) {
output += "<div class=\"cols\">";
frame = frame.push();
var t_17 = runtime.contextOrFrameLookup(context, frame, "groups");
if(t_17) {t_17 = runtime.fromIterator(t_17);
var t_15;
if(runtime.isArray(t_17)) {
var t_16 = t_17.length;
for(t_15=0; t_15 < t_17.length; t_15++) {
var t_18 = t_17[t_15][0];
frame.set("[object Object]", t_17[t_15][0]);
var t_19 = t_17[t_15][1];
frame.set("[object Object]", t_17[t_15][1]);
frame.set("loop.index", t_15 + 1);
frame.set("loop.index0", t_15);
frame.set("loop.revindex", t_16 - t_15);
frame.set("loop.revindex0", t_16 - t_15 - 1);
frame.set("loop.first", t_15 === 0);
frame.set("loop.last", t_15 === t_16 - 1);
frame.set("loop.length", t_16);
output += "<div class=\"tw\"><table><thead><tr><th>";
output += runtime.suppressValue(t_18, env.opts.autoescape);
output += "</th><th class=\"n\">건수</th><th class=\"n\">총 수수료</th><th class=\"n\">입금액</th><th class=\"n\">미수금</th></tr></thead><tbody>";
frame = frame.push();
var t_22 = t_19;
if(t_22) {t_22 = runtime.fromIterator(t_22);
var t_20;
if(runtime.isArray(t_22)) {
var t_21 = t_22.length;
for(t_20=0; t_20 < t_22.length; t_20++) {
var t_23 = t_22[t_20][0];
frame.set("[object Object]", t_22[t_20][0]);
var t_24 = t_22[t_20][1];
frame.set("[object Object]", t_22[t_20][1]);
frame.set("loop.index", t_20 + 1);
frame.set("loop.index0", t_20);
frame.set("loop.revindex", t_21 - t_20);
frame.set("loop.revindex0", t_21 - t_20 - 1);
frame.set("loop.first", t_20 === 0);
frame.set("loop.last", t_20 === t_21 - 1);
frame.set("loop.length", t_21);
output += "<tr><td class=\"nw\">";
output += runtime.suppressValue(t_23, env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(runtime.memberLookup((t_24),"count"), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_24),"total")), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_24),"received")), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_24),"unpaid")), env.opts.autoescape);
output += "</td></tr>";
;
}
} else {
t_20 = -1;
var t_21 = runtime.keys(t_22).length;
for(var t_25 in t_22) {
t_20++;
var t_26 = t_22[t_25];
frame.set("k", t_25);
frame.set("x", t_26);
frame.set("loop.index", t_20 + 1);
frame.set("loop.index0", t_20);
frame.set("loop.revindex", t_21 - t_20);
frame.set("loop.revindex0", t_21 - t_20 - 1);
frame.set("loop.first", t_20 === 0);
frame.set("loop.last", t_20 === t_21 - 1);
frame.set("loop.length", t_21);
output += "<tr><td class=\"nw\">";
output += runtime.suppressValue(t_25, env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(runtime.memberLookup((t_26),"count"), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_26),"total")), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_26),"received")), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_26),"unpaid")), env.opts.autoescape);
output += "</td></tr>";
;
}
}
}
frame = frame.pop();
output += "</tbody></table></div>";
;
}
} else {
t_15 = -1;
var t_16 = runtime.keys(t_17).length;
for(var t_27 in t_17) {
t_15++;
var t_28 = t_17[t_27];
frame.set("name", t_27);
frame.set("g", t_28);
frame.set("loop.index", t_15 + 1);
frame.set("loop.index0", t_15);
frame.set("loop.revindex", t_16 - t_15);
frame.set("loop.revindex0", t_16 - t_15 - 1);
frame.set("loop.first", t_15 === 0);
frame.set("loop.last", t_15 === t_16 - 1);
frame.set("loop.length", t_16);
output += "<div class=\"tw\"><table><thead><tr><th>";
output += runtime.suppressValue(t_27, env.opts.autoescape);
output += "</th><th class=\"n\">건수</th><th class=\"n\">총 수수료</th><th class=\"n\">입금액</th><th class=\"n\">미수금</th></tr></thead><tbody>";
frame = frame.push();
var t_31 = t_28;
if(t_31) {t_31 = runtime.fromIterator(t_31);
var t_29;
if(runtime.isArray(t_31)) {
var t_30 = t_31.length;
for(t_29=0; t_29 < t_31.length; t_29++) {
var t_32 = t_31[t_29][0];
frame.set("[object Object]", t_31[t_29][0]);
var t_33 = t_31[t_29][1];
frame.set("[object Object]", t_31[t_29][1]);
frame.set("loop.index", t_29 + 1);
frame.set("loop.index0", t_29);
frame.set("loop.revindex", t_30 - t_29);
frame.set("loop.revindex0", t_30 - t_29 - 1);
frame.set("loop.first", t_29 === 0);
frame.set("loop.last", t_29 === t_30 - 1);
frame.set("loop.length", t_30);
output += "<tr><td class=\"nw\">";
output += runtime.suppressValue(t_32, env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(runtime.memberLookup((t_33),"count"), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_33),"total")), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_33),"received")), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_33),"unpaid")), env.opts.autoescape);
output += "</td></tr>";
;
}
} else {
t_29 = -1;
var t_30 = runtime.keys(t_31).length;
for(var t_34 in t_31) {
t_29++;
var t_35 = t_31[t_34];
frame.set("k", t_34);
frame.set("x", t_35);
frame.set("loop.index", t_29 + 1);
frame.set("loop.index0", t_29);
frame.set("loop.revindex", t_30 - t_29);
frame.set("loop.revindex0", t_30 - t_29 - 1);
frame.set("loop.first", t_29 === 0);
frame.set("loop.last", t_29 === t_30 - 1);
frame.set("loop.length", t_30);
output += "<tr><td class=\"nw\">";
output += runtime.suppressValue(t_34, env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(runtime.memberLookup((t_35),"count"), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_35),"total")), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_35),"received")), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_35),"unpaid")), env.opts.autoescape);
output += "</td></tr>";
;
}
}
}
frame = frame.pop();
output += "</tbody></table></div>";
;
}
}
}
frame = frame.pop();
output += "</div>";
;
}
output += "\n<div class=\"tw\"><table><thead><tr><th>접수번호</th><th>의뢰인</th><th>고객담당</th><th>평가담당</th><th>접수월</th><th>완료월</th><th>입금월</th><th>정산월</th><th class=\"n\">총 청구금액</th><th class=\"n\">순수수료</th><th class=\"n\">여비·특용비</th><th class=\"n\">부가세</th><th class=\"n\">처리비</th><th class=\"n\">입금액</th><th class=\"n\">미수금</th><th class=\"n\">법인 공제</th><th class=\"n\">정산 예정</th><th class=\"n\">정산 확정</th><th>입금 / 정산</th></tr></thead><tbody>\n";
frame = frame.push();
var t_38 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_38) {t_38 = runtime.fromIterator(t_38);
var t_37 = t_38.length;
for(var t_36=0; t_36 < t_38.length; t_36++) {
var t_39 = t_38[t_36];
frame.set("r", t_39);
frame.set("loop.index", t_36 + 1);
frame.set("loop.index0", t_36);
frame.set("loop.revindex", t_37 - t_36);
frame.set("loop.revindex0", t_37 - t_36 - 1);
frame.set("loop.first", t_36 === 0);
frame.set("loop.last", t_36 === t_37 - 1);
frame.set("loop.length", t_37);
var t_40;
t_40 = runtime.memberLookup((t_39),"c");
frame.set("c", t_40, true);
if(frame.topLevel) {
context.setVariable("c", t_40);
}
if(frame.topLevel) {
context.addExport("c", t_40);
}
output += "<tr>";
output += runtime.suppressValue((lineno = 4, colno = 49, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"link"), "a[\"link\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 4, colno = 66, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"people"), "a[\"people\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 4, colno = 83, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"months"), "a[\"months\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 4, colno = 98, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"fees"), "a[\"fees\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += "<td class=\"n\">";
output += runtime.suppressValue((lineno = 4, colno = 126, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"amt"), "a[\"amt\"]", context, [runtime.memberLookup((runtime.memberLookup((t_39),"pay")),"corp"),runtime.memberLookup((runtime.memberLookup((t_39),"pay")),"reasons")])), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue((lineno = 4, colno = 183, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"amt"), "a[\"amt\"]", context, [runtime.memberLookup((runtime.memberLookup((t_39),"pay")),"expected"),runtime.memberLookup((runtime.memberLookup((t_39),"pay")),"reasons")])), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.memberLookup((t_39),"pay")),"confirmed")), env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue((lineno = 4, colno = 293, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"paid"), "cell[\"paid\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += " ";
output += runtime.suppressValue((lineno = 4, colno = 314, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"settle"), "cell[\"settle\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += "</td></tr>\n";
;
}
}
if (!t_37) {
output += "<tr><td colspan=\"20\" class=\"empty\">조건에 맞는 업무가 없습니다.</td></tr>";
}
frame = frame.pop();
output += "</tbody></table></div>\n";
output += runtime.suppressValue((lineno = 6, colno = 13, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"pager"), "cell[\"pager\"]", context, [runtime.contextOrFrameLookup(context, frame, "page"),runtime.contextOrFrameLookup(context, frame, "pages"),runtime.contextOrFrameLookup(context, frame, "url_with")])), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["accounting/payments.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "accounting/payments.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "accounting/payments.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "accounting/payments.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
env.getTemplate("parts.html", false, "accounting/payments.html", false, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
t_10.getExported(context.getVariables(), frame, function(t_12,t_10) {
if(t_12) { cb(t_12); return; }
context.setVariable("a", t_10);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 145;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><div><h1>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "title"), env.opts.autoescape);
output += "</h1><p>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "desc"), env.opts.autoescape);
output += "</p></div>";
output += runtime.suppressValue((lineno = 0, colno = 234, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"scope"), "a[\"scope\"]", context, [runtime.contextOrFrameLookup(context, frame, "meta"),runtime.contextOrFrameLookup(context, frame, "can"),runtime.contextOrFrameLookup(context, frame, "url_with")])), env.opts.autoescape);
output += "</div>\n";
output += runtime.suppressValue((lineno = 1, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"filter"), "a[\"filter\"]", context, [runtime.contextOrFrameLookup(context, frame, "meta"),runtime.contextOrFrameLookup(context, frame, "q"),runtime.makeKeywordArgs({"excel": false})])), env.opts.autoescape);
output += "\n<div class=\"tabs\">";
frame = frame.push();
var t_17 = runtime.contextOrFrameLookup(context, frame, "tabs");
if(t_17) {t_17 = runtime.fromIterator(t_17);
var t_15;
if(runtime.isArray(t_17)) {
var t_16 = t_17.length;
for(t_15=0; t_15 < t_17.length; t_15++) {
var t_18 = t_17[t_15][0];
frame.set("[object Object]", t_17[t_15][0]);
var t_19 = t_17[t_15][1];
frame.set("[object Object]", t_17[t_15][1]);
frame.set("loop.index", t_15 + 1);
frame.set("loop.index0", t_15);
frame.set("loop.revindex", t_16 - t_15);
frame.set("loop.revindex0", t_16 - t_15 - 1);
frame.set("loop.first", t_15 === 0);
frame.set("loop.last", t_15 === t_16 - 1);
frame.set("loop.length", t_16);
output += "<a href=\"";
output += runtime.suppressValue((lineno = 2, colno = 60, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_with"), "url_with", context, [{"tab": t_18,"page": ""}])), env.opts.autoescape);
output += "\" class=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "tab") == t_18?"on":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_19, env.opts.autoescape);
output += "</a>";
;
}
} else {
t_15 = -1;
var t_16 = runtime.keys(t_17).length;
for(var t_20 in t_17) {
t_15++;
var t_21 = t_17[t_20];
frame.set("k", t_20);
frame.set("x", t_21);
frame.set("loop.index", t_15 + 1);
frame.set("loop.index0", t_15);
frame.set("loop.revindex", t_16 - t_15);
frame.set("loop.revindex0", t_16 - t_15 - 1);
frame.set("loop.first", t_15 === 0);
frame.set("loop.last", t_15 === t_16 - 1);
frame.set("loop.length", t_16);
output += "<a href=\"";
output += runtime.suppressValue((lineno = 2, colno = 60, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_with"), "url_with", context, [{"tab": t_20,"page": ""}])), env.opts.autoescape);
output += "\" class=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "tab") == t_20?"on":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_21, env.opts.autoescape);
output += "</a>";
;
}
}
}
frame = frame.pop();
output += "</div>\n<div class=\"tw\"><table><thead><tr><th>접수번호</th><th>의뢰인</th><th>고객담당</th><th>평가담당</th><th class=\"n\">총 청구금액</th><th class=\"n\">착수금 약정</th><th class=\"n\">착수금 입금</th><th>착수금 입금일</th><th class=\"n\">잔금 입금</th><th>잔금 입금일</th><th class=\"n\">미수금</th><th>입금 상태</th><th>증빙 확인</th></tr></thead><tbody>\n";
frame = frame.push();
var t_24 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_24) {t_24 = runtime.fromIterator(t_24);
var t_23 = t_24.length;
for(var t_22=0; t_22 < t_24.length; t_22++) {
var t_25 = t_24[t_22];
frame.set("r", t_25);
frame.set("loop.index", t_22 + 1);
frame.set("loop.index0", t_22);
frame.set("loop.revindex", t_23 - t_22);
frame.set("loop.revindex0", t_23 - t_22 - 1);
frame.set("loop.first", t_22 === 0);
frame.set("loop.last", t_22 === t_23 - 1);
frame.set("loop.length", t_23);
var t_26;
t_26 = runtime.memberLookup((t_25),"c");
frame.set("c", t_26, true);
if(frame.topLevel) {
context.setVariable("c", t_26);
}
if(frame.topLevel) {
context.addExport("c", t_26);
}
output += "<tr>";
output += runtime.suppressValue((lineno = 4, colno = 49, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"link"), "a[\"link\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 4, colno = 66, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"people"), "a[\"people\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += "<td class=\"n\"><b>";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"total")), env.opts.autoescape);
output += "</b></td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"deposit_agreed")), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"deposit")), env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"deposit_date") || "-", env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"balance")), env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"balance_date") || "-", env.opts.autoescape);
output += "</td><td class=\"n ";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"unpaid")?"t-red":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"unpaid")), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue((lineno = 4, colno = 409, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"paid"), "cell[\"paid\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += "</td>\n<td class=\"nw\">";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"live")) {
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"verified"), env.opts.autoescape);
output += " / ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"live"), env.opts.autoescape);
output += "건";
;
}
else {
output += "-";
;
}
output += "</td></tr>\n";
;
}
}
if (!t_23) {
output += "<tr><td colspan=\"13\" class=\"empty\">조건에 맞는 업무가 없습니다.</td></tr>";
}
frame = frame.pop();
output += "</tbody></table></div>\n";
output += runtime.suppressValue((lineno = 7, colno = 13, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"pager"), "cell[\"pager\"]", context, [runtime.contextOrFrameLookup(context, frame, "page"),runtime.contextOrFrameLookup(context, frame, "pages"),runtime.contextOrFrameLookup(context, frame, "url_with")])), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["accounting/receivables.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "accounting/receivables.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "accounting/receivables.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "accounting/receivables.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
env.getTemplate("parts.html", false, "accounting/receivables.html", false, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
t_10.getExported(context.getVariables(), frame, function(t_12,t_10) {
if(t_12) { cb(t_12); return; }
context.setVariable("a", t_10);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 145;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><div><h1>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "title"), env.opts.autoescape);
output += "</h1><p>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "desc"), env.opts.autoescape);
output += "</p></div>";
output += runtime.suppressValue((lineno = 0, colno = 234, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"scope"), "a[\"scope\"]", context, [runtime.contextOrFrameLookup(context, frame, "meta"),runtime.contextOrFrameLookup(context, frame, "can"),runtime.contextOrFrameLookup(context, frame, "url_with")])), env.opts.autoescape);
output += "</div>\n";
output += runtime.suppressValue((lineno = 1, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"filter"), "a[\"filter\"]", context, [runtime.contextOrFrameLookup(context, frame, "meta"),runtime.contextOrFrameLookup(context, frame, "q")])), env.opts.autoescape);
output += "\n<div class=\"stats\"><div><span>미수 건수</span><b>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"count"), env.opts.autoescape);
output += "건</b></div><div><span>미수금 합계</span><b class=\"";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"unpaid")?"t-red":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"unpaid")), env.opts.autoescape);
output += "원</b></div><div><span>평가 완료 후 미수금</span><b>";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.contextOrFrameLookup(context, frame, "done_unpaid")), env.opts.autoescape);
output += "원</b></div></div>\n<div class=\"tw\"><table><thead><tr><th>접수번호</th><th>의뢰인</th><th>고객담당</th><th>평가담당</th><th class=\"n\">총 청구금액</th><th class=\"n\">입금액</th><th class=\"n\">미수금</th><th>평가완료일</th><th class=\"n\">완료 후 경과</th><th>업무 상태</th></tr></thead><tbody>\n";
frame = frame.push();
var t_17 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_17) {t_17 = runtime.fromIterator(t_17);
var t_16 = t_17.length;
for(var t_15=0; t_15 < t_17.length; t_15++) {
var t_18 = t_17[t_15];
frame.set("r", t_18);
frame.set("loop.index", t_15 + 1);
frame.set("loop.index0", t_15);
frame.set("loop.revindex", t_16 - t_15);
frame.set("loop.revindex0", t_16 - t_15 - 1);
frame.set("loop.first", t_15 === 0);
frame.set("loop.last", t_15 === t_16 - 1);
frame.set("loop.length", t_16);
var t_19;
t_19 = runtime.memberLookup((t_18),"c");
frame.set("c", t_19, true);
if(frame.topLevel) {
context.setVariable("c", t_19);
}
if(frame.topLevel) {
context.addExport("c", t_19);
}
output += "<tr>";
output += runtime.suppressValue((lineno = 4, colno = 49, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"link"), "a[\"link\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 4, colno = 66, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"people"), "a[\"people\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += "<td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"total")), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"received_total")), env.opts.autoescape);
output += "</td><td class=\"n t-red\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"unpaid")), env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"completed_date") || "-", env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"completed_date")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"completed_days") + "" + "일":"-"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue((lineno = 4, colno = 339, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"status"), "cell[\"status\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += "</td></tr>\n";
;
}
}
if (!t_16) {
output += "<tr><td colspan=\"10\" class=\"empty\">미수금이 있는 업무가 없습니다.</td></tr>";
}
frame = frame.pop();
output += "</tbody></table></div>\n";
output += runtime.suppressValue((lineno = 6, colno = 13, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"pager"), "cell[\"pager\"]", context, [runtime.contextOrFrameLookup(context, frame, "page"),runtime.contextOrFrameLookup(context, frame, "pages"),runtime.contextOrFrameLookup(context, frame, "url_with")])), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["accounting/settled.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "accounting/settled.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "accounting/settled.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "accounting/settled.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
env.getTemplate("parts.html", false, "accounting/settled.html", false, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
t_10.getExported(context.getVariables(), frame, function(t_12,t_10) {
if(t_12) { cb(t_12); return; }
context.setVariable("a", t_10);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 145;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><div><h1>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "title"), env.opts.autoescape);
output += "</h1><p>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "desc"), env.opts.autoescape);
output += "</p></div>";
output += runtime.suppressValue((lineno = 0, colno = 234, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"scope"), "a[\"scope\"]", context, [runtime.contextOrFrameLookup(context, frame, "meta"),runtime.contextOrFrameLookup(context, frame, "can"),runtime.contextOrFrameLookup(context, frame, "url_with")])), env.opts.autoescape);
output += "</div>\n";
output += runtime.suppressValue((lineno = 1, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"filter"), "a[\"filter\"]", context, [runtime.contextOrFrameLookup(context, frame, "meta"),runtime.contextOrFrameLookup(context, frame, "q")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 1, colno = 33, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"stats"), "a[\"stats\"]", context, [runtime.contextOrFrameLookup(context, frame, "t"),runtime.contextOrFrameLookup(context, frame, "meta")])), env.opts.autoescape);
output += "\n<form method=\"post\" action=\"/accounting/settlement\">\n<div class=\"tw\"><table><thead><tr>";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "user")),"is_admin")) {
output += "<th><input type=\"checkbox\" data-all aria-label=\"전체 선택\"></th>";
;
}
output += "<th>접수번호</th><th>의뢰인</th><th>고객담당</th><th>평가담당</th><th>접수월</th><th>완료월</th><th>입금월</th><th>정산월</th><th class=\"n\">총 청구금액</th><th class=\"n\">순수수료</th><th class=\"n\">여비·특용비</th><th class=\"n\">부가세</th><th class=\"n\">처리비</th><th class=\"n\">입금액</th><th class=\"n\">미수금</th><th class=\"n\">법인 공제</th><th class=\"n\">정산 확정</th><th>개인별</th><th>확정일</th></tr></thead><tbody>\n";
frame = frame.push();
var t_17 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_17) {t_17 = runtime.fromIterator(t_17);
var t_16 = t_17.length;
for(var t_15=0; t_15 < t_17.length; t_15++) {
var t_18 = t_17[t_15];
frame.set("r", t_18);
frame.set("loop.index", t_15 + 1);
frame.set("loop.index0", t_15);
frame.set("loop.revindex", t_16 - t_15);
frame.set("loop.revindex0", t_16 - t_15 - 1);
frame.set("loop.first", t_15 === 0);
frame.set("loop.last", t_15 === t_16 - 1);
frame.set("loop.length", t_16);
var t_19;
t_19 = runtime.memberLookup((t_18),"c");
frame.set("c", t_19, true);
if(frame.topLevel) {
context.setVariable("c", t_19);
}
if(frame.topLevel) {
context.addExport("c", t_19);
}
output += "<tr>";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "user")),"is_admin")) {
output += "<td><input type=\"checkbox\" name=\"case_id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"id"), env.opts.autoescape);
output += "\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"receipt_no"), env.opts.autoescape);
output += " 선택\"></td>";
;
}
output += runtime.suppressValue((lineno = 4, colno = 183, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"link"), "a[\"link\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 4, colno = 200, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"people"), "a[\"people\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 4, colno = 217, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"months"), "a[\"months\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 4, colno = 232, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"fees"), "a[\"fees\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += "<td class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.memberLookup((t_18),"pay")),"corp")), env.opts.autoescape);
output += "</td><td class=\"n\"><b>";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.memberLookup((t_18),"pay")),"confirmed")), env.opts.autoescape);
output += "</b></td><td class=\"nw\">";
frame = frame.push();
var t_22 = runtime.memberLookup((runtime.memberLookup((t_18),"pay")),"shares");
if(t_22) {t_22 = runtime.fromIterator(t_22);
var t_21 = t_22.length;
for(var t_20=0; t_20 < t_22.length; t_20++) {
var t_23 = t_22[t_20];
frame.set("s", t_23);
frame.set("loop.index", t_20 + 1);
frame.set("loop.index0", t_20);
frame.set("loop.revindex", t_21 - t_20);
frame.set("loop.revindex0", t_21 - t_20 - 1);
frame.set("loop.first", t_20 === 0);
frame.set("loop.last", t_20 === t_21 - 1);
frame.set("loop.length", t_21);
output += runtime.suppressValue(runtime.memberLookup((t_23),"name"), env.opts.autoescape);
output += " ";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_23),"amount")), env.opts.autoescape);
output += " (";
output += runtime.suppressValue(runtime.memberLookup((t_23),"rate"), env.opts.autoescape);
output += "%)";
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"last")) {
output += "<br>";
;
}
;
}
}
frame = frame.pop();
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"confirmed_at"), env.opts.autoescape);
output += "</td></tr>\n";
;
}
}
if (!t_16) {
output += "<tr><td colspan=\"20\" class=\"empty\">정산이 확정된 업무가 없습니다.</td></tr>";
}
frame = frame.pop();
output += "</tbody></table></div>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "rows")),"length") && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "user")),"is_admin")) {
output += "<div class=\"box filter\">";
output += runtime.suppressValue((lineno = 6, colno = 73, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["확정 취소 사유","reason",runtime.makeKeywordArgs({"cls": "wide","req": true})])), env.opts.autoescape);
output += "<button class=\"btn danger\" name=\"action\" value=\"revert\" data-confirm=\"선택한 건의 정산 확정을 취소할까요? 기존 확정 기록은 보존됩니다.\">선택 건 확정 취소</button></div>";
;
}
output += "</form>\n";
output += runtime.suppressValue((lineno = 7, colno = 13, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"pager"), "cell[\"pager\"]", context, [runtime.contextOrFrameLookup(context, frame, "page"),runtime.contextOrFrameLookup(context, frame, "pages"),runtime.contextOrFrameLookup(context, frame, "url_with")])), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["accounting/settlement.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "accounting/settlement.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "accounting/settlement.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "accounting/settlement.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
env.getTemplate("parts.html", false, "accounting/settlement.html", false, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
t_10.getExported(context.getVariables(), frame, function(t_12,t_10) {
if(t_12) { cb(t_12); return; }
context.setVariable("a", t_10);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 145;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><div><h1>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "title"), env.opts.autoescape);
output += "</h1><p>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "desc"), env.opts.autoescape);
output += "</p></div>";
output += runtime.suppressValue((lineno = 0, colno = 234, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"scope"), "a[\"scope\"]", context, [runtime.contextOrFrameLookup(context, frame, "meta"),runtime.contextOrFrameLookup(context, frame, "can"),runtime.contextOrFrameLookup(context, frame, "url_with")])), env.opts.autoescape);
output += "</div>\n";
output += runtime.suppressValue((lineno = 1, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"filter"), "a[\"filter\"]", context, [runtime.contextOrFrameLookup(context, frame, "meta"),runtime.contextOrFrameLookup(context, frame, "q")])), env.opts.autoescape);
output += "\n<div class=\"tabs\">";
frame = frame.push();
var t_17 = runtime.contextOrFrameLookup(context, frame, "tabs");
if(t_17) {t_17 = runtime.fromIterator(t_17);
var t_15;
if(runtime.isArray(t_17)) {
var t_16 = t_17.length;
for(t_15=0; t_15 < t_17.length; t_15++) {
var t_18 = t_17[t_15][0];
frame.set("[object Object]", t_17[t_15][0]);
var t_19 = t_17[t_15][1];
frame.set("[object Object]", t_17[t_15][1]);
var t_20 = t_17[t_15][2];
frame.set("[object Object]", t_17[t_15][2]);
frame.set("loop.index", t_15 + 1);
frame.set("loop.index0", t_15);
frame.set("loop.revindex", t_16 - t_15);
frame.set("loop.revindex0", t_16 - t_15 - 1);
frame.set("loop.first", t_15 === 0);
frame.set("loop.last", t_15 === t_16 - 1);
frame.set("loop.length", t_16);
output += "<a href=\"";
output += runtime.suppressValue((lineno = 2, colno = 63, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_with"), "url_with", context, [{"tab": t_18,"page": ""}])), env.opts.autoescape);
output += "\" class=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "tab") == t_18?"on":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_19, env.opts.autoescape);
output += " ";
output += runtime.suppressValue(t_20, env.opts.autoescape);
output += "</a>";
;
}
} else {
t_15 = -1;
var t_16 = runtime.keys(t_17).length;
for(var t_21 in t_17) {
t_15++;
var t_22 = t_17[t_21];
frame.set("k", t_21);
frame.set("x", t_22);
frame.set("loop.index", t_15 + 1);
frame.set("loop.index0", t_15);
frame.set("loop.revindex", t_16 - t_15);
frame.set("loop.revindex0", t_16 - t_15 - 1);
frame.set("loop.first", t_15 === 0);
frame.set("loop.last", t_15 === t_16 - 1);
frame.set("loop.length", t_16);
output += "<a href=\"";
output += runtime.suppressValue((lineno = 2, colno = 63, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_with"), "url_with", context, [{"tab": t_21,"page": ""}])), env.opts.autoescape);
output += "\" class=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "tab") == t_21?"on":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_22, env.opts.autoescape);
output += " ";
output += runtime.suppressValue(t_20, env.opts.autoescape);
output += "</a>";
;
}
}
}
frame = frame.pop();
output += "</div>";
output += runtime.suppressValue((lineno = 2, colno = 166, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"stats"), "a[\"stats\"]", context, [runtime.contextOrFrameLookup(context, frame, "t"),runtime.contextOrFrameLookup(context, frame, "meta")])), env.opts.autoescape);
output += "\n<form method=\"post\" action=\"/accounting/settlement\">\n<div class=\"tw\"><table><thead><tr>";
if(runtime.contextOrFrameLookup(context, frame, "tab") != "NONE") {
output += "<th><input type=\"checkbox\" data-all aria-label=\"전체 선택\"></th>";
;
}
output += "<th>접수번호</th><th>의뢰인</th><th>고객담당</th><th>평가담당</th><th>접수월</th><th>완료월</th><th>입금월</th><th>정산월</th><th class=\"n\">총 청구금액</th><th class=\"n\">순수수료</th><th class=\"n\">여비·특용비</th><th class=\"n\">부가세</th><th class=\"n\">처리비</th><th class=\"n\">입금액</th><th class=\"n\">미수금</th>";
if(runtime.contextOrFrameLookup(context, frame, "tab") == "NONE") {
output += "<th>충족하지 못한 조건</th>";
;
}
else {
output += "<th class=\"n\">법인 공제</th><th class=\"n\">정산 예정</th>";
;
}
output += "</tr></thead><tbody>\n";
frame = frame.push();
var t_25 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_25) {t_25 = runtime.fromIterator(t_25);
var t_24 = t_25.length;
for(var t_23=0; t_23 < t_25.length; t_23++) {
var t_26 = t_25[t_23];
frame.set("r", t_26);
frame.set("loop.index", t_23 + 1);
frame.set("loop.index0", t_23);
frame.set("loop.revindex", t_24 - t_23);
frame.set("loop.revindex0", t_24 - t_23 - 1);
frame.set("loop.first", t_23 === 0);
frame.set("loop.last", t_23 === t_24 - 1);
frame.set("loop.length", t_24);
var t_27;
t_27 = runtime.memberLookup((t_26),"c");
frame.set("c", t_27, true);
if(frame.topLevel) {
context.setVariable("c", t_27);
}
if(frame.topLevel) {
context.addExport("c", t_27);
}
output += "<tr>";
if(runtime.contextOrFrameLookup(context, frame, "tab") != "NONE") {
output += "<td><input type=\"checkbox\" name=\"case_id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"id"), env.opts.autoescape);
output += "\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"receipt_no"), env.opts.autoescape);
output += " 선택\"></td>";
;
}
output += runtime.suppressValue((lineno = 5, colno = 183, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"link"), "a[\"link\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 5, colno = 200, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"people"), "a[\"people\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 5, colno = 217, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"months"), "a[\"months\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 5, colno = 232, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"fees"), "a[\"fees\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
if(runtime.contextOrFrameLookup(context, frame, "tab") == "NONE") {
output += "<td>";
output += runtime.suppressValue(env.getFilter("join").call(context, runtime.memberLookup((t_26),"missing"),", "), env.opts.autoescape);
output += "</td>";
;
}
else {
output += "<td class=\"n\">";
output += runtime.suppressValue((lineno = 5, colno = 327, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"amt"), "a[\"amt\"]", context, [runtime.memberLookup((runtime.memberLookup((t_26),"pay")),"corp"),runtime.memberLookup((runtime.memberLookup((t_26),"pay")),"reasons")])), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue((lineno = 5, colno = 384, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "a")),"amt"), "a[\"amt\"]", context, [runtime.memberLookup((runtime.memberLookup((t_26),"pay")),"expected"),runtime.memberLookup((runtime.memberLookup((t_26),"pay")),"reasons")])), env.opts.autoescape);
if(runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((t_26),"pay")),"reasons")),"length")) {
output += "<br><small class=\"t-sub\">";
output += runtime.suppressValue(env.getFilter("join").call(context, runtime.memberLookup((runtime.memberLookup((t_26),"pay")),"reasons"),", "), env.opts.autoescape);
output += "</small>";
;
}
output += "</td>";
;
}
output += "</tr>\n";
;
}
}
if (!t_24) {
output += "<tr><td colspan=\"20\" class=\"empty\">해당하는 업무가 없습니다.</td></tr>";
}
frame = frame.pop();
output += "</tbody></table></div>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "rows")),"length") && runtime.contextOrFrameLookup(context, frame, "tab") != "NONE") {
output += "<div class=\"box filter\">\n";
if(runtime.contextOrFrameLookup(context, frame, "tab") == "") {
output += runtime.suppressValue((lineno = 8, colno = 29, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["정산월 (미지정 건에 적용)","month",runtime.contextOrFrameLookup(context, frame, "default_month"),runtime.makeKeywordArgs({"type": "month","cls": "wide"})])), env.opts.autoescape);
output += "<button class=\"btn\" name=\"action\" value=\"check\">선택 건 정산 대상 확인</button>\n";
;
}
else {
if(runtime.contextOrFrameLookup(context, frame, "tab") == "CHECKED") {
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "user")),"is_admin")) {
output += "<button class=\"btn\" name=\"action\" value=\"approve\">선택 건 관리자 승인</button>";
;
}
else {
output += "<p class=\"note\">관리자 승인을 기다리는 업무입니다.</p>";
;
}
output += "<button class=\"btn line\" name=\"action\" value=\"revert\">대상 확인 취소</button>\n";
;
}
else {
if((lineno = 10, colno = 19, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "can"), "can", context, ["accounting.manage"]))) {
output += "<button class=\"btn\" name=\"action\" value=\"confirm\" data-confirm=\"선택한 건의 정산을 확정할까요? 확정 후에는 수수료와 입금을 수정할 수 없습니다.\">선택 건 정산 확정</button>";
;
}
else {
output += "<p class=\"note\">정산 확정을 기다리는 업무입니다.</p>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "user")),"is_admin")) {
output += "<button class=\"btn line\" name=\"action\" value=\"revert\">승인 취소</button>";
;
}
;
}
;
}
output += "</div>";
;
}
output += "</form>\n";
output += runtime.suppressValue((lineno = 11, colno = 13, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"pager"), "cell[\"pager\"]", context, [runtime.contextOrFrameLookup(context, frame, "page"),runtime.contextOrFrameLookup(context, frame, "pages"),runtime.contextOrFrameLookup(context, frame, "url_with")])), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/employee_form.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "admin/employee_form.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "admin/employee_form.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "admin/employee_form.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 102;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><h1>";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "emp")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "emp")),"name") + "" + " 계정 수정":"직원 등록"), env.opts.autoescape);
output += "</h1></div>\n<form method=\"post\">\n<section class=\"box\"><h2>계정 정보</h2><div class=\"grid\">\n";
if(runtime.contextOrFrameLookup(context, frame, "emp")) {
output += "<label class=\"f\"><span>아이디</span><input value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "emp")),"username"), env.opts.autoescape);
output += "\" readonly></label>\n";
;
}
else {
output += runtime.suppressValue((lineno = 4, colno = 21, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["아이디","username",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"username"),runtime.makeKeywordArgs({"req": true,"hint": "영문·숫자 3자 이상","attrs": "autocomplete=\"off\""})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 5, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["임시 비밀번호","password",runtime.makeKeywordArgs({"type": "password","req": true,"hint": "8자 이상, 첫 로그인 때 변경","attrs": "autocomplete=\"new-password\" minlength=\"8\""})])), env.opts.autoescape);
;
}
output += "\n";
output += runtime.suppressValue((lineno = 6, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["이름","name",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"name"),runtime.makeKeywordArgs({"req": true})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 6, colno = 58, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["계정 구분","role",(lineno = 6, colno = 81, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"ROLES")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"role")])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 7, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["소속","department",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"department")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 7, colno = 59, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["직위","position",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"position")])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 8, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["연락처","phone",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"phone")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 8, colno = 50, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["이메일","email",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"email"),runtime.makeKeywordArgs({"type": "email"})])), env.opts.autoescape);
output += "\n<div class=\"w4\"><label class=\"chk\"><input type=\"checkbox\" name=\"is_active\" value=\"1\" ";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"is_active")?"checked":""), env.opts.autoescape);
output += ">사용 중 (해제하면 즉시 로그아웃되고 로그인할 수 없습니다)</label></div></div></section>\n<section class=\"box\"><h2>평가사 정보</h2><div class=\"grid\"><div class=\"w4\"><label class=\"chk\"><input type=\"checkbox\" name=\"is_appraiser\" value=\"1\" ";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"is_appraiser")?"checked":""), env.opts.autoescape);
output += ">평가사로 등록 (평가담당자로 배정할 수 있습니다)</label></div>\n";
output += runtime.suppressValue((lineno = 11, colno = 12, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"checks"), "ui[\"checks\"]", context, ["담당 지역","regions",(lineno = 11, colno = 37, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "same"), "same", context, [runtime.contextOrFrameLookup(context, frame, "regions"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"regions")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"regions")])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 12, colno = 12, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"checks"), "ui[\"checks\"]", context, ["평가 가능 대상","target_types",(lineno = 12, colno = 45, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "same"), "same", context, [runtime.contextOrFrameLookup(context, frame, "targets"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"target_types")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"target_types")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 12, colno = 102, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["배정 희망","assign_pref",(lineno = 12, colno = 132, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"ASSIGN_PREFS")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"assign_pref") || ""])), env.opts.autoescape);
output += "</div></section>\n<section class=\"box stack\"><h2>개별 권한</h2><p class=\"note\">관리자는 아래 항목과 관계없이 모든 권한을 가집니다.</p>";
output += runtime.suppressValue((lineno = 13, colno = 102, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"checks"), "ui[\"checks\"]", context, ["일반 직원에게 추가로 허용할 권한","permissions",(lineno = 13, colno = 145, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"PERMISSIONS")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"permissions")])), env.opts.autoescape);
output += "</section>\n<div class=\"row\"><button class=\"btn\">저장</button><a class=\"btn line\" href=\"/admin/employees\">취소</a></div></form>\n";
if(runtime.contextOrFrameLookup(context, frame, "emp") && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "emp")),"id") != runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "user")),"id")) {
output += "<br><form class=\"box\" method=\"post\" action=\"/admin/employees/";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "emp")),"id"), env.opts.autoescape);
output += "/password\"><h2>비밀번호 초기화</h2>\n<div class=\"filter\"><label class=\"f wide\"><span>새 임시 비밀번호 (8자 이상)</span><input type=\"password\" name=\"password\" minlength=\"8\" required autocomplete=\"new-password\"></label><button class=\"btn line\">초기화</button></div></form>";
;
}
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/employees.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "admin/employees.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "admin/employees.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "admin/employees.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 102;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><div><h1>직원 관리</h1><p>계정 생성, 수정, 비활성화, 권한 설정</p></div><a class=\"btn\" href=\"/admin/employees/new\">직원 등록</a></div>\n<div class=\"tw\"><table><thead><tr><th>이름</th><th>아이디</th><th>구분</th><th>소속 / 직위</th><th>평가사</th><th>개별 권한</th><th>상태</th><th></th></tr></thead><tbody>\n";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("e", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<tr><td><b>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"name"), env.opts.autoescape);
output += "</b></td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"username"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"role_label"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue((runtime.memberLookup((t_15),"department") + "" + ((runtime.memberLookup((t_15),"department") && runtime.memberLookup((t_15),"position")?" / ":"")) + "" + runtime.memberLookup((t_15),"position")) || "-", env.opts.autoescape);
output += "</td>\n<td>";
if(runtime.memberLookup((t_15),"is_appraiser")) {
output += "<span class=\"tag\">평가사</span>";
;
}
else {
output += "-";
;
}
output += "</td>\n<td>";
if(runtime.memberLookup((t_15),"is_admin")) {
output += "모든 권한";
;
}
else {
frame = frame.push();
var t_18 = runtime.memberLookup((t_15),"permissions");
if(t_18) {t_18 = runtime.fromIterator(t_18);
var t_17 = t_18.length;
for(var t_16=0; t_16 < t_18.length; t_16++) {
var t_19 = t_18[t_16];
frame.set("c", t_19);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += runtime.suppressValue(runtime.memberLookup(((lineno = 4, colno = 91, runtime.callWrap(runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"PERMISSIONS")),t_19)),"split"), "C[\"PERMISSIONS\"][\"c\"][\"split\"]", context, [" ("]))),0), env.opts.autoescape);
output += runtime.suppressValue((!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"last")?", ":""), env.opts.autoescape);
;
}
}
if (!t_17) {
output += "-";
}
frame = frame.pop();
;
}
output += "</td>\n<td>";
if(runtime.memberLookup((t_15),"is_active")) {
output += "<span class=\"tag green\">사용 중</span>";
;
}
else {
output += "<span class=\"tag gray\">비활성</span>";
;
}
output += "</td>\n<td><a class=\"btn line sm\" href=\"/admin/employees/";
output += runtime.suppressValue(runtime.memberLookup((t_15),"id"), env.opts.autoescape);
output += "\">수정</a></td></tr>";
;
}
}
frame = frame.pop();
output += "</tbody></table></div>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/logs.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "admin/logs.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "admin/logs.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "admin/logs.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 102;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><div><h1>변경 이력</h1><p>계정, 권한, 설정, 업무, 입금, 정산의 모든 변경 기록</p></div></div>\n<div class=\"tw\"><table><thead><tr><th>일시</th><th>직원</th><th>구분</th><th>작업</th><th>항목</th><th>변경 전</th><th>변경 후</th><th>비고</th></tr></thead><tbody>\n";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("l", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<tr><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),0), env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),1), env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),2), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),3), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),4), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),5), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),6), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),7), env.opts.autoescape);
output += "</td></tr>";
;
}
}
if (!t_13) {
output += "<tr><td colspan=\"8\" class=\"empty\">기록이 없습니다.</td></tr>";
}
frame = frame.pop();
output += "</tbody></table></div>\n<div class=\"pager\">";
if(runtime.contextOrFrameLookup(context, frame, "page") > 1) {
output += "<a class=\"btn line sm\" href=\"/admin/logs?page=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "page") - 1, env.opts.autoescape);
output += "\">이전</a>";
;
}
output += "<span>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "page"), env.opts.autoescape);
output += "쪽</span>";
if(runtime.contextOrFrameLookup(context, frame, "more")) {
output += "<a class=\"btn line sm\" href=\"/admin/logs?page=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "page") + 1, env.opts.autoescape);
output += "\">다음</a>";
;
}
output += "</div>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/settings.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "admin/settings.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "admin/settings.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "admin/settings.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 102;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><h1>시스템 설정</h1></div>\n<form class=\"box\" method=\"post\" action=\"/admin/settings/work\"><h2>업무 조회 및 기준 목록</h2><div class=\"grid\">\n<fieldset class=\"f w4 stack\"><legend>업무 조회 방식</legend>\n<label class=\"chk\"><input type=\"radio\" name=\"visibility_mode\" value=\"A\" ";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"visibility_mode") == "A"?"checked":""), env.opts.autoescape);
output += ">A안: 모든 직원이 법인 전체 업무를 조회하고, 본인 담당 또는 권한이 있는 업무만 수정</label>\n<label class=\"chk\"><input type=\"radio\" name=\"visibility_mode\" value=\"B\" ";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"visibility_mode") == "B"?"checked":""), env.opts.autoescape);
output += ">B안: 일반 직원은 본인이 접수하거나 배정받은 업무만 조회, 관리자만 전체 조회</label></fieldset>\n<div class=\"w4\"><label class=\"chk\"><input type=\"checkbox\" name=\"show_sensitive_to_all\" value=\"1\" ";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"show_sensitive_to_all")?"checked":""), env.opts.autoescape);
output += ">A안에서 타 직원 업무의 연락처와 수수료도 모든 직원에게 공개 (해제 시 가림 처리)</label></div>\n";
output += runtime.suppressValue((lineno = 6, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["마감 임박 기준(일)","due_soon_days",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"due_soon_days"),runtime.makeKeywordArgs({"type": "number","req": true,"attrs": "min=\"0\" max=\"60\""})])), env.opts.autoescape);
output += "<div class=\"w4 note\">아래 목록은 한 줄에 하나씩 입력합니다.</div>\n";
frame = frame.push();
var t_14 = [["appraisal_types","평가 유형"],["target_types","평가 대상"],["purposes","평가 목적"],["regions","평가 지역"]];
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_12;
if(runtime.isArray(t_14)) {
var t_13 = t_14.length;
for(t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12][0];
frame.set("[object Object]", t_14[t_12][0]);
var t_16 = t_14[t_12][1];
frame.set("[object Object]", t_14[t_12][1]);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<label class=\"f\"><span>";
output += runtime.suppressValue(t_16, env.opts.autoescape);
output += "</span><textarea name=\"";
output += runtime.suppressValue(t_15, env.opts.autoescape);
output += "\" rows=\"8\" required>";
output += runtime.suppressValue(env.getFilter("join").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),t_15),"\n"), env.opts.autoescape);
output += "</textarea></label>";
;
}
} else {
t_12 = -1;
var t_13 = runtime.keys(t_14).length;
for(var t_17 in t_14) {
t_12++;
var t_18 = t_14[t_17];
frame.set("k", t_17);
frame.set("t", t_18);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<label class=\"f\"><span>";
output += runtime.suppressValue(t_18, env.opts.autoescape);
output += "</span><textarea name=\"";
output += runtime.suppressValue(t_17, env.opts.autoescape);
output += "\" rows=\"8\" required>";
output += runtime.suppressValue(env.getFilter("join").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),t_17),"\n"), env.opts.autoescape);
output += "</textarea></label>";
;
}
}
}
frame = frame.pop();
output += "\n<label class=\"f\"><span>평가담당자 없이 진행하는 유형</span><textarea name=\"types_without_appraiser\" rows=\"3\">";
output += runtime.suppressValue(env.getFilter("join").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"types_without_appraiser"),"\n"), env.opts.autoescape);
output += "</textarea></label><div class=\"w4\"><button class=\"btn\">업무 설정 저장</button></div></div></form>\n<form class=\"box\" method=\"post\" action=\"/admin/settings/tax\"><h2>수수료 세무 기준</h2><p class=\"note\">기준이 확정되기 전에는 '직접 입력'으로 두세요. 자동 계산은 과세 여부를 '과세' 또는 '면세'로 지정한 업무에만 적용됩니다. 총 청구금액은 순수수료 + 여비·실비 + 특용비 + 부가가치세이며, 부가가치세도 이 합계를 기준으로 계산합니다.</p><div class=\"grid\">\n";
output += runtime.suppressValue((lineno = 10, colno = 12, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["부가가치세 계산","vat_mode",[["manual","직접 입력"],["auto","자동 계산"]],runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"vat_mode")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 10, colno = 104, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["세율(%)","vat_rate",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"vat_rate"),runtime.makeKeywordArgs({"attrs": "inputmode=\"decimal\" placeholder=\"미설정\""})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 11, colno = 12, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["처리비 과세","vat_include_handling",[["1","과세 대상에 포함"],["0","과세 대상에서 제외"]],(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"vat_include_handling") == null?"":((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"vat_include_handling")?"1":"0"))),runtime.makeKeywordArgs({"blank": "미설정"})])), env.opts.autoescape);
output += "<div class=\"w4\"><label class=\"chk\"><input type=\"checkbox\" name=\"handling_billed\" value=\"1\" ";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"handling_billed")?"checked":""), env.opts.autoescape);
output += ">처리비를 총 청구금액에 포함 (해제 시 내부 지급액으로만 관리)</label></div><div class=\"w4\"><button class=\"btn\">세무 기준 저장</button></div></div></form>\n<form class=\"box\" method=\"post\" action=\"/admin/settings/settlement\"><h2>정산 조건과 배분 기준</h2><div class=\"grid\"><fieldset class=\"f w4 stack\"><legend>정산 가능 조건 (선택한 조건을 모두 충족해야 정산 가능)</legend>\n";
frame = frame.push();
var t_21 = [["require_paid","잔금 입금 완료"],["require_shipped","평가서 발송 완료"],["require_verified","입금 증빙 확인"],["require_fees","수수료 및 처리비 입력"]];
if(t_21) {t_21 = runtime.fromIterator(t_21);
var t_19;
if(runtime.isArray(t_21)) {
var t_20 = t_21.length;
for(t_19=0; t_19 < t_21.length; t_19++) {
var t_22 = t_21[t_19][0];
frame.set("[object Object]", t_21[t_19][0]);
var t_23 = t_21[t_19][1];
frame.set("[object Object]", t_21[t_19][1]);
frame.set("loop.index", t_19 + 1);
frame.set("loop.index0", t_19);
frame.set("loop.revindex", t_20 - t_19);
frame.set("loop.revindex0", t_20 - t_19 - 1);
frame.set("loop.first", t_19 === 0);
frame.set("loop.last", t_19 === t_20 - 1);
frame.set("loop.length", t_20);
output += "<label class=\"chk\"><input type=\"checkbox\" name=\"";
output += runtime.suppressValue(t_22, env.opts.autoescape);
output += "\" value=\"1\" ";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),t_22)?"checked":""), env.opts.autoescape);
output += ">";
output += runtime.suppressValue(t_23, env.opts.autoescape);
output += "</label>";
;
}
} else {
t_19 = -1;
var t_20 = runtime.keys(t_21).length;
for(var t_24 in t_21) {
t_19++;
var t_25 = t_21[t_24];
frame.set("k", t_24);
frame.set("t", t_25);
frame.set("loop.index", t_19 + 1);
frame.set("loop.index0", t_19);
frame.set("loop.revindex", t_20 - t_19);
frame.set("loop.revindex0", t_20 - t_19 - 1);
frame.set("loop.first", t_19 === 0);
frame.set("loop.last", t_19 === t_20 - 1);
frame.set("loop.length", t_20);
output += "<label class=\"chk\"><input type=\"checkbox\" name=\"";
output += runtime.suppressValue(t_24, env.opts.autoescape);
output += "\" value=\"1\" ";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),t_24)?"checked":""), env.opts.autoescape);
output += ">";
output += runtime.suppressValue(t_25, env.opts.autoescape);
output += "</label>";
;
}
}
}
frame = frame.pop();
output += "</fieldset>\n<p class=\"w4 note\">아래 기준이 정해지면 언제든 등록할 수 있습니다. 필요한 기준이 비어 있는 업무는 금액을 계산하지 않고 '미설정'으로 표시됩니다.<br>계산식: 배분 기준액 × (1 − 법인 공제율) × 담당자 배분율, 원 미만 버림. 배분율 합이 100%보다 작으면 나머지는 배분하지 않습니다. 여비·특용비·인센티브는 배분액과 별도로 더해 지급합니다.</p>\n";
output += runtime.suppressValue((lineno = 15, colno = 12, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["처리비 공제 방식","handling_method",(lineno = 15, colno = 50, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"HANDLING_METHODS")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"handling_method"),runtime.makeKeywordArgs({"blank": "미설정","cls": "w2"})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 15, colno = 130, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["법인 공제율(%)","corp_rate",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"corp_rate"),runtime.makeKeywordArgs({"attrs": "inputmode=\"decimal\" placeholder=\"미설정\""})])), env.opts.autoescape);
output += "<div></div>\n";
output += runtime.suppressValue((lineno = 16, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["고객담당자 기본 배분율(%)","customer_rate",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"customer_rate"),runtime.makeKeywordArgs({"attrs": "inputmode=\"decimal\" placeholder=\"미설정\""})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 16, colno = 128, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["평가담당자 기본 배분율(%)","appraiser_rate",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"appraiser_rate"),runtime.makeKeywordArgs({"attrs": "inputmode=\"decimal\" placeholder=\"미설정\""})])), env.opts.autoescape);
output += "\n<div class=\"w4\"></div>\n";
frame = frame.push();
var t_28 = [["expense_payee","여비·실비"],["special_fee_payee","특용비"],["cash_special_payee","현금특용비"]];
if(t_28) {t_28 = runtime.fromIterator(t_28);
var t_26;
if(runtime.isArray(t_28)) {
var t_27 = t_28.length;
for(t_26=0; t_26 < t_28.length; t_26++) {
var t_29 = t_28[t_26][0];
frame.set("[object Object]", t_28[t_26][0]);
var t_30 = t_28[t_26][1];
frame.set("[object Object]", t_28[t_26][1]);
frame.set("loop.index", t_26 + 1);
frame.set("loop.index0", t_26);
frame.set("loop.revindex", t_27 - t_26);
frame.set("loop.revindex0", t_27 - t_26 - 1);
frame.set("loop.first", t_26 === 0);
frame.set("loop.last", t_26 === t_27 - 1);
frame.set("loop.length", t_27);
output += runtime.suppressValue((lineno = 18, colno = 116, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, [t_30,t_29,(lineno = 18, colno = 128, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"PAYEES")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),t_29),runtime.makeKeywordArgs({"blank": "미설정"})])), env.opts.autoescape);
;
}
} else {
t_26 = -1;
var t_27 = runtime.keys(t_28).length;
for(var t_31 in t_28) {
t_26++;
var t_32 = t_28[t_31];
frame.set("k", t_31);
frame.set("t", t_32);
frame.set("loop.index", t_26 + 1);
frame.set("loop.index0", t_26);
frame.set("loop.revindex", t_27 - t_26);
frame.set("loop.revindex0", t_27 - t_26 - 1);
frame.set("loop.first", t_26 === 0);
frame.set("loop.last", t_26 === t_27 - 1);
frame.set("loop.length", t_27);
output += runtime.suppressValue((lineno = 18, colno = 116, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, [t_32,t_31,(lineno = 18, colno = 128, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"PAYEES")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),t_31),runtime.makeKeywordArgs({"blank": "미설정"})])), env.opts.autoescape);
;
}
}
}
frame = frame.pop();
output += "<div></div>\n";
output += runtime.suppressValue((lineno = 19, colno = 12, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["고객담당자 인센티브","incentive_mode",(lineno = 19, colno = 50, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"INCENTIVE_MODES")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"incentive_mode"),runtime.makeKeywordArgs({"blank": "미설정"})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 19, colno = 118, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["인센티브율(%)","incentive_rate",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"incentive_rate"),runtime.makeKeywordArgs({"hint": "비율 방식에서 사용. 업무별로 입력한 금액이 있으면 그 금액을 우선","cls": "w2","attrs": "inputmode=\"decimal\" placeholder=\"미설정\""})])), env.opts.autoescape);
output += "\n<div class=\"w4\"><button class=\"btn\">정산 기준 저장</button></div></div></form>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["base.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<header class=\"top\"><a class=\"brand\" href=\"/\"><img src=\"assets/logo.png\" alt=\"\"><div><b>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"COMPANY"), env.opts.autoescape);
output += "</b><span>통합업무시스템</span></div></a>\n<nav class=\"main-nav\" aria-label=\"대메뉴\">";
frame = frame.push();
var t_3 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"MODULES");
if(t_3) {t_3 = runtime.fromIterator(t_3);
var t_2 = t_3.length;
for(var t_1=0; t_1 < t_3.length; t_1++) {
var t_4 = t_3[t_1];
frame.set("m", t_4);
frame.set("loop.index", t_1 + 1);
frame.set("loop.index0", t_1);
frame.set("loop.revindex", t_2 - t_1);
frame.set("loop.revindex0", t_2 - t_1 - 1);
frame.set("loop.first", t_1 === 0);
frame.set("loop.last", t_1 === t_2 - 1);
frame.set("loop.length", t_2);
if(!runtime.memberLookup((t_4),"admin") || runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "user")),"is_admin")) {
output += "<a href=\"";
output += runtime.suppressValue(runtime.memberLookup((t_4),"path"), env.opts.autoescape);
output += "\" class=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "module") && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "module")),"key") == runtime.memberLookup((t_4),"key")?"on":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_4),"title"), env.opts.autoescape);
output += "</a>";
;
}
;
}
}
frame = frame.pop();
output += "</nav>\n<div class=\"me\"><b>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "user")),"name"), env.opts.autoescape);
output += "</b><span class=\"tag\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "user")),"role_label"), env.opts.autoescape);
output += "</span><a class=\"pw\" href=\"/account/password\">비밀번호 변경</a><button type=\"button\" class=\"btn line sm\" data-logout>로그아웃</button></div></header>\n<div class=\"shell\">";
if(runtime.contextOrFrameLookup(context, frame, "module") && runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "module")),"items")),"length")) {
output += "<nav class=\"side\" aria-label=\"하위 메뉴\"><h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "module")),"title"), env.opts.autoescape);
output += "</h2>";
frame = frame.push();
var t_7 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "module")),"items");
if(t_7) {t_7 = runtime.fromIterator(t_7);
var t_6 = t_7.length;
for(var t_5=0; t_5 < t_7.length; t_5++) {
var t_8 = t_7[t_5];
frame.set("i", t_8);
frame.set("loop.index", t_5 + 1);
frame.set("loop.index0", t_5);
frame.set("loop.revindex", t_6 - t_5);
frame.set("loop.revindex0", t_6 - t_5 - 1);
frame.set("loop.first", t_5 === 0);
frame.set("loop.last", t_5 === t_6 - 1);
frame.set("loop.length", t_6);
if(!runtime.memberLookup((t_8),"perm") || (lineno = 3, colno = 172, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "can"), "can", context, [runtime.memberLookup((t_8),"perm")]))) {
output += "<a href=\"";
output += runtime.suppressValue(runtime.memberLookup((t_8),"path"), env.opts.autoescape);
output += "\" class=\"";
output += runtime.suppressValue(((lineno = 3, colno = 230, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "active"), "active", context, [t_8]))?"on":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_8),"title"), env.opts.autoescape);
output += "</a>";
;
}
;
}
}
frame = frame.pop();
output += "</nav>";
;
}
output += "\n<main><div id=\"msg\" aria-live=\"polite\">";
if(runtime.contextOrFrameLookup(context, frame, "flash")) {
output += "<div class=\"msg ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "flash")),0), env.opts.autoescape);
output += "\" role=\"status\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "flash")),1), env.opts.autoescape);
output += "</div>";
;
}
output += "</div>";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_10,t_9) {
if(t_10) { cb(t_10); return; }
output += t_9;
output += "</main></div>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 4;
var colno = 139;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["cells.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
var macro_t_1 = runtime.makeMacro(
["c"], 
[], 
function (l_c, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("c", l_c);
var t_2 = "";var t_3;
t_3 = runtime.memberLookup((l_c),"overall_status");
frame.set("s", t_3, true);
if(frame.topLevel) {
context.setVariable("s", t_3);
}
if(frame.topLevel) {
context.addExport("s", t_3);
}
t_2 += "<span class=\"tag ";
t_2 += runtime.suppressValue((runtime.inOperator(runtime.contextOrFrameLookup(context, frame, "s"),["평가 완료","발송 완료"])?"green":((runtime.inOperator(runtime.contextOrFrameLookup(context, frame, "s"),["착수금 입금 전","잔금 입금 전","발송 대기","홀딩"])?"amber":((runtime.inOperator(runtime.contextOrFrameLookup(context, frame, "s"),["취소","반려"])?"gray":""))))), env.opts.autoescape);
t_2 += "\">";
t_2 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "s"), env.opts.autoescape);
t_2 += "</span>";
;
frame = callerFrame;
return new runtime.SafeString(t_2);
});
context.addExport("status");
context.setVariable("status", macro_t_1);
output += "\n";
var macro_t_4 = runtime.makeMacro(
["c"], 
[], 
function (l_c, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("c", l_c);
var t_5 = "";if(runtime.memberLookup((l_c),"due_date")) {
t_5 += "<span class=\"nw\">";
t_5 += runtime.suppressValue(runtime.memberLookup((l_c),"due_date"), env.opts.autoescape);
t_5 += "</span>";
if(runtime.memberLookup((l_c),"due") == "overdue") {
t_5 += " <span class=\"tag red\">";
t_5 += runtime.suppressValue(-runtime.memberLookup((l_c),"due_days"), env.opts.autoescape);
t_5 += "일 초과</span>";
;
}
else {
if(runtime.memberLookup((l_c),"due") == "soon") {
t_5 += " <span class=\"tag amber\">";
t_5 += runtime.suppressValue((runtime.memberLookup((l_c),"due_days")?"D-" + "" + runtime.memberLookup((l_c),"due_days"):"오늘"), env.opts.autoescape);
t_5 += "</span>";
;
}
;
}
;
}
else {
t_5 += "-";
;
}
;
frame = callerFrame;
return new runtime.SafeString(t_5);
});
context.addExport("due");
context.setVariable("due", macro_t_4);
output += "\n";
var macro_t_6 = runtime.makeMacro(
["c"], 
[], 
function (l_c, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("c", l_c);
var t_7 = "";t_7 += "<span class=\"tag ";
t_7 += runtime.suppressValue((runtime.memberLookup((l_c),"settlement_status") == "READY"?"amber":((runtime.memberLookup((l_c),"settlement_status") == "CONFIRMED"?"green":((runtime.memberLookup((l_c),"settlement_status") == "NONE"?"gray":""))))), env.opts.autoescape);
t_7 += "\">";
t_7 += runtime.suppressValue(runtime.memberLookup((l_c),"settlement_label"), env.opts.autoescape);
t_7 += "</span>";
;
frame = callerFrame;
return new runtime.SafeString(t_7);
});
context.addExport("settle");
context.setVariable("settle", macro_t_6);
output += "\n";
var macro_t_8 = runtime.makeMacro(
["c"], 
[], 
function (l_c, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("c", l_c);
var t_9 = "";t_9 += "<span class=\"tag ";
t_9 += runtime.suppressValue((runtime.memberLookup((l_c),"payment_status") == "PAID"?"green":((runtime.memberLookup((l_c),"payment_status") == "UNSET"?"gray":"amber"))), env.opts.autoescape);
t_9 += "\">";
t_9 += runtime.suppressValue(runtime.memberLookup((l_c),"payment_label"), env.opts.autoescape);
t_9 += "</span>";
;
frame = callerFrame;
return new runtime.SafeString(t_9);
});
context.addExport("paid");
context.setVariable("paid", macro_t_8);
output += "\n";
var macro_t_10 = runtime.makeMacro(
["page", "pages", "url_with"], 
[], 
function (l_page, l_pages, l_url_with, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("page", l_page);
frame.set("pages", l_pages);
frame.set("url_with", l_url_with);
var t_11 = "";if(l_pages > 1) {
t_11 += "<div class=\"pager\">";
if(l_page > 1) {
t_11 += "<a class=\"btn line sm\" href=\"";
t_11 += runtime.suppressValue((lineno = 4, colno = 134, runtime.callWrap(l_url_with, "url_with", context, [{"page": l_page - 1}])), env.opts.autoescape);
t_11 += "\">이전</a>";
;
}
t_11 += "<span>";
t_11 += runtime.suppressValue(l_page, env.opts.autoescape);
t_11 += " / ";
t_11 += runtime.suppressValue(l_pages, env.opts.autoescape);
t_11 += "쪽</span>";
if(l_page < l_pages) {
t_11 += "<a class=\"btn line sm\" href=\"";
t_11 += runtime.suppressValue((lineno = 4, colno = 271, runtime.callWrap(l_url_with, "url_with", context, [{"page": l_page + 1}])), env.opts.autoescape);
t_11 += "\">다음</a>";
;
}
t_11 += "</div>";
;
}
;
frame = callerFrame;
return new runtime.SafeString(t_11);
});
context.addExport("pager");
context.setVariable("pager", macro_t_10);
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["error.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "error.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 28;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"box\"><h1>화면을 열 수 없습니다</h1><p class=\"note\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "message"), env.opts.autoescape);
output += "</p><br><div class=\"row\"><button type=\"button\" class=\"btn\" data-retry>다시 시도</button><a class=\"btn line\" href=\"/\">메인 화면</a></div></div>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["home.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "home.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "home.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "home.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 102;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><div><h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "user")),"name"), env.opts.autoescape);
output += "님, 안녕하세요</h1><p>";
output += runtime.suppressValue(env.getFilter("kdate").call(context, runtime.contextOrFrameLookup(context, frame, "today")), env.opts.autoescape);
output += "</p></div></div>\n<nav class=\"menu\" aria-label=\"프로그램\">";
frame = frame.push();
var t_14 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"MODULES");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("m", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
if(!runtime.memberLookup((t_15),"admin")) {
output += "<a href=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"path"), env.opts.autoescape);
output += "\" class=\"";
output += runtime.suppressValue((!runtime.memberLookup((t_15),"ready")?"soon":""), env.opts.autoescape);
output += "\"><b>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"title"), env.opts.autoescape);
output += "</b><span>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"desc"), env.opts.autoescape);
output += "</span><i>";
output += runtime.suppressValue((runtime.memberLookup((t_15),"ready")?"열기":"개발 예정"), env.opts.autoescape);
output += "</i></a>";
;
}
;
}
}
frame = frame.pop();
output += "</nav>\n<div class=\"head\"><h2>내 업무 요약</h2><a class=\"btn\" href=\"/work/new\">신규 접수</a></div>\n<div class=\"stats\">";
frame = frame.push();
var t_18 = runtime.contextOrFrameLookup(context, frame, "stats");
if(t_18) {t_18 = runtime.fromIterator(t_18);
var t_16;
if(runtime.isArray(t_18)) {
var t_17 = t_18.length;
for(t_16=0; t_16 < t_18.length; t_16++) {
var t_19 = t_18[t_16][0];
frame.set("[object Object]", t_18[t_16][0]);
var t_20 = t_18[t_16][1];
frame.set("[object Object]", t_18[t_16][1]);
var t_21 = t_18[t_16][2];
frame.set("[object Object]", t_18[t_16][2]);
var t_22 = t_18[t_16][3];
frame.set("[object Object]", t_18[t_16][3]);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += "<a class=\"st\" href=\"";
output += runtime.suppressValue(t_21, env.opts.autoescape);
output += "\"><span>";
output += runtime.suppressValue(t_19, env.opts.autoescape);
output += "</span><b class=\"";
output += runtime.suppressValue((t_20?t_22:""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_20, env.opts.autoescape);
output += "건</b></a>";
;
}
} else {
t_16 = -1;
var t_17 = runtime.keys(t_18).length;
for(var t_23 in t_18) {
t_16++;
var t_24 = t_18[t_23];
frame.set("t", t_23);
frame.set("n", t_24);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += "<a class=\"st\" href=\"";
output += runtime.suppressValue(t_21, env.opts.autoescape);
output += "\"><span>";
output += runtime.suppressValue(t_23, env.opts.autoescape);
output += "</span><b class=\"";
output += runtime.suppressValue((t_24?t_22:""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_24, env.opts.autoescape);
output += "건</b></a>";
;
}
}
}
frame = frame.pop();
output += "</div>\n<div class=\"tw\"><table><thead><tr><th>마감일</th><th>접수번호</th><th>의뢰인</th><th>소재지</th><th>상태</th></tr></thead><tbody>\n";
frame = frame.push();
var t_27 = runtime.contextOrFrameLookup(context, frame, "due");
if(t_27) {t_27 = runtime.fromIterator(t_27);
var t_26 = t_27.length;
for(var t_25=0; t_25 < t_27.length; t_25++) {
var t_28 = t_27[t_25];
frame.set("c", t_28);
frame.set("loop.index", t_25 + 1);
frame.set("loop.index0", t_25);
frame.set("loop.revindex", t_26 - t_25);
frame.set("loop.revindex0", t_26 - t_25 - 1);
frame.set("loop.first", t_25 === 0);
frame.set("loop.last", t_25 === t_26 - 1);
frame.set("loop.length", t_26);
output += "<tr><td>";
output += runtime.suppressValue((lineno = 5, colno = 37, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"due"), "cell[\"due\"]", context, [t_28])), env.opts.autoescape);
output += "</td><td class=\"nw\"><a href=\"/work/cases/";
output += runtime.suppressValue(runtime.memberLookup((t_28),"id"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_28),"receipt_no"), env.opts.autoescape);
output += "</a></td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_28),"client_name"), env.opts.autoescape);
output += "</td><td class=\"addr\">";
output += runtime.suppressValue(runtime.memberLookup((t_28),"address") || "-", env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue((lineno = 5, colno = 213, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"status"), "cell[\"status\"]", context, [t_28])), env.opts.autoescape);
output += "</td></tr>";
;
}
}
if (!t_26) {
output += "<tr><td colspan=\"5\" class=\"empty\">마감일이 있는 진행 업무가 없습니다.</td></tr>";
}
frame = frame.pop();
output += "</tbody></table></div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["login.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("ui.html", false, "login.html", false, function(t_2,t_1) {
if(t_2) { cb(t_2); return; }
t_1.getExported(function(t_3,t_1) {
if(t_3) { cb(t_3); return; }
context.setVariable("ui", t_1);
output += "<main class=\"auth\"><div class=\"box\"><img src=\"assets/logo.png\" alt=\"\"><h1>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "company"), env.opts.autoescape);
output += "</h1><p>통합업무시스템</p>\n<div id=\"msg\" aria-live=\"polite\">";
if(runtime.contextOrFrameLookup(context, frame, "flash")) {
output += "<div class=\"msg ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "flash")),0), env.opts.autoescape);
output += "\" role=\"status\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "flash")),1), env.opts.autoescape);
output += "</div>";
;
}
output += "</div>\n<form method=\"post\" data-login>";
output += runtime.suppressValue((lineno = 2, colno = 42, runtime.callWrap(runtime.memberLookup((t_1),"input"), "ui[\"input\"]", context, ["아이디","username",runtime.makeKeywordArgs({"type": "text","req": true,"attrs": "autocomplete=\"username\" autocapitalize=\"none\" maxlength=\"50\""})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 3, colno = 11, runtime.callWrap(runtime.memberLookup((t_1),"input"), "ui[\"input\"]", context, ["비밀번호","password",runtime.makeKeywordArgs({"type": "password","req": true,"attrs": "autocomplete=\"current-password\""})])), env.opts.autoescape);
output += "<button class=\"btn\">로그인</button></form></div></main>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["parts.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("ui.html", false, "parts.html", false, function(t_2,t_1) {
if(t_2) { cb(t_2); return; }
t_1.getExported(function(t_3,t_1) {
if(t_3) { cb(t_3); return; }
context.setVariable("ui", t_1);
output += "\n";
var macro_t_4 = runtime.makeMacro(
["q", "can", "url_with"], 
[], 
function (l_q, l_can, l_url_with, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("q", l_q);
frame.set("can", l_can);
frame.set("url_with", l_url_with);
var t_5 = "";if((lineno = 1, colno = 44, runtime.callWrap(l_can, "can", context, ["accounting.view_all"])) && !runtime.inOperator(runtime.memberLookup((l_q),"view"),["my","all"])) {
t_5 += "<div class=\"tabs\"><a href=\"";
t_5 += runtime.suppressValue((lineno = 1, colno = 139, runtime.callWrap(l_url_with, "url_with", context, [{"scope": "","staff": "","page": ""}])), env.opts.autoescape);
t_5 += "\" class=\"";
t_5 += runtime.suppressValue((!runtime.memberLookup((l_q),"all")?"on":""), env.opts.autoescape);
t_5 += "\">내 업무</a><a href=\"";
t_5 += runtime.suppressValue((lineno = 1, colno = 238, runtime.callWrap(l_url_with, "url_with", context, [{"scope": "all","page": ""}])), env.opts.autoescape);
t_5 += "\" class=\"";
t_5 += runtime.suppressValue((runtime.memberLookup((l_q),"all")?"on":""), env.opts.autoescape);
t_5 += "\">법인 전체</a></div>";
;
}
;
frame = callerFrame;
return new runtime.SafeString(t_5);
});
context.addExport("scope");
context.setVariable("scope", macro_t_4);
output += "\n";
var macro_t_6 = runtime.makeMacro(
["q", "p"], 
["excel"], 
function (l_q, l_p, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("q", l_q);
frame.set("p", l_p);
frame.set("excel", Object.prototype.hasOwnProperty.call(kwargs, "excel") ? kwargs["excel"] : true);var t_7 = "";t_7 += "<form class=\"box filter\" method=\"get\">";
if(runtime.memberLookup((l_p),"scope")) {
t_7 += "<input type=\"hidden\" name=\"scope\" value=\"";
t_7 += runtime.suppressValue(runtime.memberLookup((l_p),"scope"), env.opts.autoescape);
t_7 += "\">";
;
}
if(runtime.memberLookup((l_p),"tab")) {
t_7 += "<input type=\"hidden\" name=\"tab\" value=\"";
t_7 += runtime.suppressValue(runtime.memberLookup((l_p),"tab"), env.opts.autoescape);
t_7 += "\">";
;
}
t_7 += "\n";
if(!runtime.inOperator(runtime.memberLookup((l_q),"view"),["settlement","settled"])) {
t_7 += runtime.suppressValue((lineno = 3, colno = 59, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["월 기준","basis",runtime.memberLookup((l_q),"bases"),runtime.memberLookup((l_q),"basis")])), env.opts.autoescape);
;
}
t_7 += runtime.suppressValue((lineno = 3, colno = 119, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, [(runtime.inOperator(runtime.memberLookup((l_q),"view"),["settlement","settled"])?"정산월":"조회월"),"month",runtime.memberLookup((l_q),"month"),runtime.makeKeywordArgs({"type": "month"})])), env.opts.autoescape);
t_7 += "\n";
t_7 += runtime.suppressValue((lineno = 4, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["검색","q",runtime.memberLookup((l_p),"q"),runtime.makeKeywordArgs({"type": "search","cls": "wide","attrs": "placeholder=\"감정서번호, 의뢰인, 소재지\""})])), env.opts.autoescape);
if(runtime.memberLookup((l_q),"all")) {
t_7 += runtime.suppressValue((lineno = 4, colno = 122, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["담당자","staff",runtime.memberLookup((l_q),"staff"),runtime.memberLookup((l_p),"staff"),runtime.makeKeywordArgs({"blank": "전체"})])), env.opts.autoescape);
;
}
t_7 += "\n";
if(runtime.inOperator(runtime.memberLookup((l_q),"view"),["my","all"])) {
t_7 += "<label class=\"chk\"><input type=\"checkbox\" name=\"dead\" value=\"1\" ";
t_7 += runtime.suppressValue((runtime.memberLookup((l_p),"dead") == "1"?"checked":""), env.opts.autoescape);
t_7 += ">반려·취소 포함</label>";
;
}
t_7 += "\n<button class=\"btn\">조회</button>";
if(runtime.contextOrFrameLookup(context, frame, "excel")) {
t_7 += "<button class=\"btn line\" formaction=\"/accounting/export\" name=\"view\" value=\"";
t_7 += runtime.suppressValue(runtime.memberLookup((l_q),"view"), env.opts.autoescape);
t_7 += "\">엑셀 다운로드</button>";
;
}
t_7 += "</form>";
;
frame = callerFrame;
return new runtime.SafeString(t_7);
});
context.addExport("filter");
context.setVariable("filter", macro_t_6);
output += "\n";
var macro_t_8 = runtime.makeMacro(
["t", "q"], 
[], 
function (l_t, l_q, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("t", l_t);
frame.set("q", l_q);
var t_9 = "";t_9 += "<div class=\"stats\">";
frame = frame.push();
var t_12 = [["총 청구금액","total"],["순수수료","net"],["여비·특용비","extra"],["부가가치세","vat"],["처리비","handling"],["입금액","received"],["미수금","unpaid"]];
if(t_12) {t_12 = runtime.fromIterator(t_12);
var t_10;
if(runtime.isArray(t_12)) {
var t_11 = t_12.length;
for(t_10=0; t_10 < t_12.length; t_10++) {
var t_13 = t_12[t_10][0];
frame.set("[object Object]", t_12[t_10][0]);
var t_14 = t_12[t_10][1];
frame.set("[object Object]", t_12[t_10][1]);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
t_9 += "<div><span>";
t_9 += runtime.suppressValue(t_13, env.opts.autoescape);
t_9 += "</span><b class=\"";
t_9 += runtime.suppressValue((t_14 == "unpaid" && runtime.memberLookup((l_t),t_14)?"t-red":""), env.opts.autoescape);
t_9 += "\">";
t_9 += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((l_t),t_14)), env.opts.autoescape);
t_9 += "원</b></div>";
;
}
} else {
t_10 = -1;
var t_11 = runtime.keys(t_12).length;
for(var t_15 in t_12) {
t_10++;
var t_16 = t_12[t_15];
frame.set("k", t_15);
frame.set("n", t_16);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
t_9 += "<div><span>";
t_9 += runtime.suppressValue(t_15, env.opts.autoescape);
t_9 += "</span><b class=\"";
t_9 += runtime.suppressValue((t_16 == "unpaid" && runtime.memberLookup((l_t),t_16)?"t-red":""), env.opts.autoescape);
t_9 += "\">";
t_9 += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((l_t),t_16)), env.opts.autoescape);
t_9 += "원</b></div>";
;
}
}
}
frame = frame.pop();
t_9 += "\n";
if(runtime.memberLookup((l_q),"month") && runtime.memberLookup((l_q),"basis") == "paid") {
t_9 += "<div><span>";
t_9 += runtime.suppressValue(runtime.memberLookup((l_q),"month"), env.opts.autoescape);
t_9 += " 입금액</span><b>";
t_9 += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((l_t),"month_paid")), env.opts.autoescape);
t_9 += "원</b></div>";
;
}
t_9 += "\n";
frame = frame.push();
var t_19 = [["법인 공제금액","corp"],["개인 정산 예정","expected"],["개인 정산 확정","confirmed"]];
if(t_19) {t_19 = runtime.fromIterator(t_19);
var t_17;
if(runtime.isArray(t_19)) {
var t_18 = t_19.length;
for(t_17=0; t_17 < t_19.length; t_17++) {
var t_20 = t_19[t_17][0];
frame.set("[object Object]", t_19[t_17][0]);
var t_21 = t_19[t_17][1];
frame.set("[object Object]", t_19[t_17][1]);
frame.set("loop.index", t_17 + 1);
frame.set("loop.index0", t_17);
frame.set("loop.revindex", t_18 - t_17);
frame.set("loop.revindex0", t_18 - t_17 - 1);
frame.set("loop.first", t_17 === 0);
frame.set("loop.last", t_17 === t_18 - 1);
frame.set("loop.length", t_18);
t_9 += "<div><span>";
t_9 += runtime.suppressValue(t_20, env.opts.autoescape);
t_9 += "</span><b>";
if(runtime.memberLookup((l_t),"count") > 0 && runtime.memberLookup((l_t),"unset") == runtime.memberLookup((l_t),"count") && t_21 != "confirmed") {
t_9 += "미설정";
;
}
else {
t_9 += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((l_t),t_21)), env.opts.autoescape);
t_9 += "원";
;
}
t_9 += "</b></div>";
;
}
} else {
t_17 = -1;
var t_18 = runtime.keys(t_19).length;
for(var t_22 in t_19) {
t_17++;
var t_23 = t_19[t_22];
frame.set("k", t_22);
frame.set("n", t_23);
frame.set("loop.index", t_17 + 1);
frame.set("loop.index0", t_17);
frame.set("loop.revindex", t_18 - t_17);
frame.set("loop.revindex0", t_18 - t_17 - 1);
frame.set("loop.first", t_17 === 0);
frame.set("loop.last", t_17 === t_18 - 1);
frame.set("loop.length", t_18);
t_9 += "<div><span>";
t_9 += runtime.suppressValue(t_22, env.opts.autoescape);
t_9 += "</span><b>";
if(runtime.memberLookup((l_t),"count") > 0 && runtime.memberLookup((l_t),"unset") == runtime.memberLookup((l_t),"count") && t_23 != "confirmed") {
t_9 += "미설정";
;
}
else {
t_9 += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((l_t),t_23)), env.opts.autoescape);
t_9 += "원";
;
}
t_9 += "</b></div>";
;
}
}
}
frame = frame.pop();
t_9 += "</div>\n";
if(runtime.memberLookup((l_t),"unset")) {
t_9 += "<p class=\"note\">정산금액이 산출되지 않은 업무 ";
t_9 += runtime.suppressValue(runtime.memberLookup((l_t),"unset"), env.opts.autoescape);
t_9 += "건은 정산 합계에 포함되지 않습니다. 배분 기준은 관리자 설정에서 등록합니다.</p><br>";
;
}
;
frame = callerFrame;
return new runtime.SafeString(t_9);
});
context.addExport("stats");
context.setVariable("stats", macro_t_8);
output += "\n";
var macro_t_24 = runtime.makeMacro(
["v", "reasons"], 
[], 
function (l_v, l_reasons, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("v", l_v);
frame.set("reasons", l_reasons);
var t_25 = "";if(l_v == null) {
t_25 += "<span class=\"tag gray\" title=\"";
t_25 += runtime.suppressValue(env.getFilter("join").call(context, l_reasons,", "), env.opts.autoescape);
t_25 += "\">미설정</span>";
;
}
else {
t_25 += runtime.suppressValue(env.getFilter("won").call(context, l_v), env.opts.autoescape);
;
}
;
frame = callerFrame;
return new runtime.SafeString(t_25);
});
context.addExport("amt");
context.setVariable("amt", macro_t_24);
output += "\n";
var macro_t_26 = runtime.makeMacro(
["c"], 
[], 
function (l_c, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("c", l_c);
var t_27 = "";t_27 += "<td class=\"nw\"><a href=\"/work/cases/";
t_27 += runtime.suppressValue(runtime.memberLookup((l_c),"id"), env.opts.autoescape);
t_27 += "\"><b>";
t_27 += runtime.suppressValue(runtime.memberLookup((l_c),"receipt_no"), env.opts.autoescape);
t_27 += "</b></a></td><td>";
t_27 += runtime.suppressValue(runtime.memberLookup((l_c),"client_name"), env.opts.autoescape);
t_27 += "</td>";
;
frame = callerFrame;
return new runtime.SafeString(t_27);
});
context.addExport("link");
context.setVariable("link", macro_t_26);
output += "\n";
var macro_t_28 = runtime.makeMacro(
["c"], 
[], 
function (l_c, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("c", l_c);
var t_29 = "";t_29 += "<td class=\"nw\">";
t_29 += runtime.suppressValue(runtime.memberLookup((l_c),"manager"), env.opts.autoescape);
t_29 += "</td><td class=\"nw\">";
t_29 += runtime.suppressValue(runtime.memberLookup((l_c),"appraiser") || "-", env.opts.autoescape);
t_29 += "</td>";
;
frame = callerFrame;
return new runtime.SafeString(t_29);
});
context.addExport("people");
context.setVariable("people", macro_t_28);
output += "\n";
var macro_t_30 = runtime.makeMacro(
["c"], 
[], 
function (l_c, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("c", l_c);
var t_31 = "";t_31 += "<td class=\"nw\">";
t_31 += runtime.suppressValue(runtime.memberLookup((l_c),"month_received"), env.opts.autoescape);
t_31 += "</td><td class=\"nw\">";
t_31 += runtime.suppressValue(runtime.memberLookup((l_c),"month_completed") || "-", env.opts.autoescape);
t_31 += "</td><td class=\"nw\">";
t_31 += runtime.suppressValue(runtime.memberLookup((l_c),"month_paid") || "-", env.opts.autoescape);
t_31 += "</td><td class=\"nw\">";
t_31 += runtime.suppressValue(runtime.memberLookup((l_c),"settlement_month") || "-", env.opts.autoescape);
t_31 += "</td>";
;
frame = callerFrame;
return new runtime.SafeString(t_31);
});
context.addExport("months");
context.setVariable("months", macro_t_30);
output += "\n";
var macro_t_32 = runtime.makeMacro(
["f"], 
[], 
function (l_f, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("f", l_f);
var t_33 = "";t_33 += "<td class=\"n\"><b>";
t_33 += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((l_f),"total")), env.opts.autoescape);
t_33 += "</b></td><td class=\"n\">";
t_33 += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((l_f),"net_fee")), env.opts.autoescape);
t_33 += "</td><td class=\"n\">";
t_33 += runtime.suppressValue(env.getFilter("won").call(context, ((runtime.memberLookup((l_f),"expense") || 0) + (runtime.memberLookup((l_f),"special_fee") || 0))), env.opts.autoescape);
t_33 += "</td><td class=\"n\">";
t_33 += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((l_f),"vat")), env.opts.autoescape);
t_33 += "</td><td class=\"n\">";
t_33 += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((l_f),"handling_fee")), env.opts.autoescape);
t_33 += "</td><td class=\"n\">";
t_33 += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((l_f),"received_total")), env.opts.autoescape);
t_33 += "</td><td class=\"n ";
t_33 += runtime.suppressValue((runtime.memberLookup((l_f),"unpaid")?"t-red":""), env.opts.autoescape);
t_33 += "\">";
t_33 += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((l_f),"unpaid")), env.opts.autoescape);
t_33 += "</td>";
;
frame = callerFrame;
return new runtime.SafeString(t_33);
});
context.addExport("fees");
context.setVariable("fees", macro_t_32);
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["password.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "password.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "password.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "password.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 102;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><h1>비밀번호 변경</h1></div>\n<form class=\"box\" method=\"post\"><div class=\"grid\">\n";
output += runtime.suppressValue((lineno = 2, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["현재 비밀번호","current",runtime.makeKeywordArgs({"type": "password","req": true,"attrs": "autocomplete=\"current-password\""})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 3, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["새 비밀번호","password",runtime.makeKeywordArgs({"type": "password","req": true,"hint": "8자 이상","attrs": "autocomplete=\"new-password\" minlength=\"8\""})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 4, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["새 비밀번호 확인","password2",runtime.makeKeywordArgs({"type": "password","req": true,"attrs": "autocomplete=\"new-password\""})])), env.opts.autoescape);
output += "\n<div class=\"w4\"><button class=\"btn\">변경</button></div></div></form>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["placeholder.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "placeholder.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "placeholder.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "placeholder.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 102;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><div><h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "module")),"title"), env.opts.autoescape);
output += "</h1><p>이 프로그램은 추후 개발될 예정입니다. 아래는 본인에게 배정되어 진행 중인 업무입니다.</p></div></div>\n<div class=\"tw\"><table><thead><tr><th>접수번호</th><th>감정서번호</th><th>의뢰인</th><th>평가 유형 / 대상</th><th>소재지</th><th>마감일</th><th>상태</th></tr></thead><tbody>\n";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("c", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<tr><td class=\"nw\"><a href=\"/work/cases/";
output += runtime.suppressValue(runtime.memberLookup((t_15),"id"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"receipt_no"), env.opts.autoescape);
output += "</a></td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"report_no") || "-", env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"client_name"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"appraisal_type"), env.opts.autoescape);
output += " / ";
output += runtime.suppressValue(runtime.memberLookup((t_15),"target_type"), env.opts.autoescape);
output += "</td><td class=\"addr\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"address") || "-", env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"due_date") || "-", env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue((lineno = 2, colno = 317, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"status"), "cell[\"status\"]", context, [t_15])), env.opts.autoescape);
output += "</td></tr>";
;
}
}
if (!t_13) {
output += "<tr><td colspan=\"7\" class=\"empty\">배정받은 진행 업무가 없습니다.</td></tr>";
}
frame = frame.pop();
output += "</tbody></table></div>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["ui.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
var macro_t_1 = runtime.makeMacro(
["label", "name"], 
["value", "type", "cls", "req", "hint", "attrs"], 
function (l_label, l_name, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("label", l_label);
frame.set("name", l_name);
frame.set("value", Object.prototype.hasOwnProperty.call(kwargs, "value") ? kwargs["value"] : "");frame.set("type", Object.prototype.hasOwnProperty.call(kwargs, "type") ? kwargs["type"] : "text");frame.set("cls", Object.prototype.hasOwnProperty.call(kwargs, "cls") ? kwargs["cls"] : "");frame.set("req", Object.prototype.hasOwnProperty.call(kwargs, "req") ? kwargs["req"] : false);frame.set("hint", Object.prototype.hasOwnProperty.call(kwargs, "hint") ? kwargs["hint"] : "");frame.set("attrs", Object.prototype.hasOwnProperty.call(kwargs, "attrs") ? kwargs["attrs"] : "");var t_2 = "";t_2 += "<label class=\"f ";
t_2 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "cls"), env.opts.autoescape);
t_2 += "\"><span class=\"";
t_2 += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "req")?"req":""), env.opts.autoescape);
t_2 += "\">";
t_2 += runtime.suppressValue(l_label, env.opts.autoescape);
t_2 += "</span><input type=\"";
t_2 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "type"), env.opts.autoescape);
t_2 += "\" name=\"";
t_2 += runtime.suppressValue(l_name, env.opts.autoescape);
t_2 += "\" value=\"";
t_2 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "value"), env.opts.autoescape);
t_2 += "\" ";
t_2 += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "req")?"required":""), env.opts.autoescape);
t_2 += " ";
t_2 += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "attrs")), env.opts.autoescape);
t_2 += ">";
if(runtime.contextOrFrameLookup(context, frame, "hint")) {
t_2 += "<small>";
t_2 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "hint"), env.opts.autoescape);
t_2 += "</small>";
;
}
t_2 += "</label>";
;
frame = callerFrame;
return new runtime.SafeString(t_2);
});
context.addExport("input");
context.setVariable("input", macro_t_1);
output += "\n";
var macro_t_3 = runtime.makeMacro(
["label", "name"], 
["value", "cls", "hint", "attrs"], 
function (l_label, l_name, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("label", l_label);
frame.set("name", l_name);
frame.set("value", Object.prototype.hasOwnProperty.call(kwargs, "value") ? kwargs["value"] : null);frame.set("cls", Object.prototype.hasOwnProperty.call(kwargs, "cls") ? kwargs["cls"] : "");frame.set("hint", Object.prototype.hasOwnProperty.call(kwargs, "hint") ? kwargs["hint"] : "");frame.set("attrs", Object.prototype.hasOwnProperty.call(kwargs, "attrs") ? kwargs["attrs"] : "");var t_4 = "";t_4 += "<label class=\"f ";
t_4 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "cls"), env.opts.autoescape);
t_4 += "\"><span>";
t_4 += runtime.suppressValue(l_label, env.opts.autoescape);
t_4 += "</span><input class=\"money\" inputmode=\"numeric\" name=\"";
t_4 += runtime.suppressValue(l_name, env.opts.autoescape);
t_4 += "\" value=\"";
t_4 += runtime.suppressValue(env.getFilter("comma").call(context, runtime.contextOrFrameLookup(context, frame, "value")), env.opts.autoescape);
t_4 += "\" ";
t_4 += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "attrs")), env.opts.autoescape);
t_4 += ">";
if(runtime.contextOrFrameLookup(context, frame, "hint")) {
t_4 += "<small>";
t_4 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "hint"), env.opts.autoescape);
t_4 += "</small>";
;
}
t_4 += "</label>";
;
frame = callerFrame;
return new runtime.SafeString(t_4);
});
context.addExport("money");
context.setVariable("money", macro_t_3);
output += "\n";
var macro_t_5 = runtime.makeMacro(
["label", "name", "options"], 
["value", "blank", "cls", "req", "hint", "attrs"], 
function (l_label, l_name, l_options, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("label", l_label);
frame.set("name", l_name);
frame.set("options", l_options);
frame.set("value", Object.prototype.hasOwnProperty.call(kwargs, "value") ? kwargs["value"] : "");frame.set("blank", Object.prototype.hasOwnProperty.call(kwargs, "blank") ? kwargs["blank"] : null);frame.set("cls", Object.prototype.hasOwnProperty.call(kwargs, "cls") ? kwargs["cls"] : "");frame.set("req", Object.prototype.hasOwnProperty.call(kwargs, "req") ? kwargs["req"] : false);frame.set("hint", Object.prototype.hasOwnProperty.call(kwargs, "hint") ? kwargs["hint"] : "");frame.set("attrs", Object.prototype.hasOwnProperty.call(kwargs, "attrs") ? kwargs["attrs"] : "");var t_6 = "";t_6 += "<label class=\"f ";
t_6 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "cls"), env.opts.autoescape);
t_6 += "\"><span class=\"";
t_6 += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "req")?"req":""), env.opts.autoescape);
t_6 += "\">";
t_6 += runtime.suppressValue(l_label, env.opts.autoescape);
t_6 += "</span><select name=\"";
t_6 += runtime.suppressValue(l_name, env.opts.autoescape);
t_6 += "\" ";
t_6 += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "req")?"required":""), env.opts.autoescape);
t_6 += " ";
t_6 += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "attrs")), env.opts.autoescape);
t_6 += ">\n";
if(runtime.contextOrFrameLookup(context, frame, "blank") != null) {
t_6 += "<option value=\"\">";
t_6 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "blank"), env.opts.autoescape);
t_6 += "</option>";
;
}
t_6 += "\n";
frame = frame.push();
var t_9 = l_options;
if(t_9) {t_9 = runtime.fromIterator(t_9);
var t_7;
if(runtime.isArray(t_9)) {
var t_8 = t_9.length;
for(t_7=0; t_7 < t_9.length; t_7++) {
var t_10 = t_9[t_7][0];
frame.set("[object Object]", t_9[t_7][0]);
var t_11 = t_9[t_7][1];
frame.set("[object Object]", t_9[t_7][1]);
frame.set("loop.index", t_7 + 1);
frame.set("loop.index0", t_7);
frame.set("loop.revindex", t_8 - t_7);
frame.set("loop.revindex0", t_8 - t_7 - 1);
frame.set("loop.first", t_7 === 0);
frame.set("loop.last", t_7 === t_8 - 1);
frame.set("loop.length", t_8);
t_6 += "<option value=\"";
t_6 += runtime.suppressValue(t_10, env.opts.autoescape);
t_6 += "\" ";
t_6 += runtime.suppressValue(((lineno = 9, colno = 75, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "same_text"), "same_text", context, [t_10,runtime.contextOrFrameLookup(context, frame, "value")]))?"selected":""), env.opts.autoescape);
t_6 += ">";
t_6 += runtime.suppressValue(t_11, env.opts.autoescape);
t_6 += "</option>";
;
}
} else {
t_7 = -1;
var t_8 = runtime.keys(t_9).length;
for(var t_12 in t_9) {
t_7++;
var t_13 = t_9[t_12];
frame.set("k", t_12);
frame.set("t", t_13);
frame.set("loop.index", t_7 + 1);
frame.set("loop.index0", t_7);
frame.set("loop.revindex", t_8 - t_7);
frame.set("loop.revindex0", t_8 - t_7 - 1);
frame.set("loop.first", t_7 === 0);
frame.set("loop.last", t_7 === t_8 - 1);
frame.set("loop.length", t_8);
t_6 += "<option value=\"";
t_6 += runtime.suppressValue(t_12, env.opts.autoescape);
t_6 += "\" ";
t_6 += runtime.suppressValue(((lineno = 9, colno = 75, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "same_text"), "same_text", context, [t_12,runtime.contextOrFrameLookup(context, frame, "value")]))?"selected":""), env.opts.autoescape);
t_6 += ">";
t_6 += runtime.suppressValue(t_13, env.opts.autoescape);
t_6 += "</option>";
;
}
}
}
frame = frame.pop();
t_6 += "</select>";
if(runtime.contextOrFrameLookup(context, frame, "hint")) {
t_6 += "<small>";
t_6 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "hint"), env.opts.autoescape);
t_6 += "</small>";
;
}
t_6 += "</label>";
;
frame = callerFrame;
return new runtime.SafeString(t_6);
});
context.addExport("select");
context.setVariable("select", macro_t_5);
output += "\n";
var macro_t_14 = runtime.makeMacro(
["label", "name", "options", "values"], 
["cls"], 
function (l_label, l_name, l_options, l_values, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("label", l_label);
frame.set("name", l_name);
frame.set("options", l_options);
frame.set("values", l_values);
frame.set("cls", Object.prototype.hasOwnProperty.call(kwargs, "cls") ? kwargs["cls"] : "w4");var t_15 = "";t_15 += "<fieldset class=\"f ";
t_15 += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "cls"), env.opts.autoescape);
t_15 += "\"><legend>";
t_15 += runtime.suppressValue(l_label, env.opts.autoescape);
t_15 += "</legend>";
frame = frame.push();
var t_18 = l_options;
if(t_18) {t_18 = runtime.fromIterator(t_18);
var t_16;
if(runtime.isArray(t_18)) {
var t_17 = t_18.length;
for(t_16=0; t_16 < t_18.length; t_16++) {
var t_19 = t_18[t_16][0];
frame.set("[object Object]", t_18[t_16][0]);
var t_20 = t_18[t_16][1];
frame.set("[object Object]", t_18[t_16][1]);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
t_15 += "<label class=\"chk\"><input type=\"checkbox\" name=\"";
t_15 += runtime.suppressValue(l_name, env.opts.autoescape);
t_15 += "\" value=\"";
t_15 += runtime.suppressValue(t_19, env.opts.autoescape);
t_15 += "\" ";
t_15 += runtime.suppressValue(((lineno = 12, colno = 178, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "has"), "has", context, [l_values,t_19]))?"checked":""), env.opts.autoescape);
t_15 += ">";
t_15 += runtime.suppressValue(t_20, env.opts.autoescape);
t_15 += "</label>";
;
}
} else {
t_16 = -1;
var t_17 = runtime.keys(t_18).length;
for(var t_21 in t_18) {
t_16++;
var t_22 = t_18[t_21];
frame.set("k", t_21);
frame.set("t", t_22);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
t_15 += "<label class=\"chk\"><input type=\"checkbox\" name=\"";
t_15 += runtime.suppressValue(l_name, env.opts.autoescape);
t_15 += "\" value=\"";
t_15 += runtime.suppressValue(t_21, env.opts.autoescape);
t_15 += "\" ";
t_15 += runtime.suppressValue(((lineno = 12, colno = 178, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "has"), "has", context, [l_values,t_21]))?"checked":""), env.opts.autoescape);
t_15 += ">";
t_15 += runtime.suppressValue(t_22, env.opts.autoescape);
t_15 += "</label>";
;
}
}
}
frame = frame.pop();
t_15 += "</fieldset>";
;
frame = callerFrame;
return new runtime.SafeString(t_15);
});
context.addExport("checks");
context.setVariable("checks", macro_t_14);
output += "\n\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["work/assign.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "work/assign.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "work/assign.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "work/assign.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 102;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><div><h1>평가사 배정</h1><p>배정하면 해당 평가사의 내 배정 현황에 바로 표시됩니다.</p></div>\n<div class=\"tabs\"><a href=\"";
output += runtime.suppressValue((lineno = 1, colno = 38, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_with"), "url_with", context, [{"scope": ""}])), env.opts.autoescape);
output += "\" class=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "scope") == "mine"?"on":""), env.opts.autoescape);
output += "\">내 업무</a><a href=\"";
output += runtime.suppressValue((lineno = 1, colno = 122, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_with"), "url_with", context, [{"scope": "all"}])), env.opts.autoescape);
output += "\" class=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "scope") == "all"?"on":""), env.opts.autoescape);
output += "\">전체</a></div></div>\n<div class=\"tabs\"><a href=\"";
output += runtime.suppressValue((lineno = 2, colno = 38, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_with"), "url_with", context, [{"show": ""}])), env.opts.autoescape);
output += "\" class=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "show") == "waiting"?"on":""), env.opts.autoescape);
output += "\">배정 대기</a><a href=\"";
output += runtime.suppressValue((lineno = 2, colno = 124, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_with"), "url_with", context, [{"show": "assigned"}])), env.opts.autoescape);
output += "\" class=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "show") == "assigned"?"on":""), env.opts.autoescape);
output += "\">배정됨 (재배정)</a></div>\n<div class=\"tw\"><table><thead><tr><th>접수번호</th><th>의뢰인</th><th>지역 / 대상</th><th>소재지</th><th>고객담당</th><th>마감일</th>";
if(runtime.contextOrFrameLookup(context, frame, "show") == "assigned") {
output += "<th>현재 평가사</th>";
;
}
output += "<th>배정</th></tr></thead><tbody>\n";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("c", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<tr><td class=\"nw\"><a href=\"/work/cases/";
output += runtime.suppressValue(runtime.memberLookup((t_15),"id"), env.opts.autoescape);
output += "\"><b>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"receipt_no"), env.opts.autoescape);
output += "</b></a></td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"client_name"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"region") || "-", env.opts.autoescape);
output += " / ";
output += runtime.suppressValue(runtime.memberLookup((t_15),"target_type"), env.opts.autoescape);
output += "</td><td class=\"addr\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"address") || "-", env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"manager"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue((lineno = 4, colno = 279, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"due"), "cell[\"due\"]", context, [t_15])), env.opts.autoescape);
output += "</td>";
if(runtime.contextOrFrameLookup(context, frame, "show") == "assigned") {
output += "<td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"appraiser"), env.opts.autoescape);
output += "</td>";
;
}
output += "\n<td>";
if(runtime.memberLookup((t_15),"assignable")) {
output += "<form class=\"row nowrap\" method=\"post\" action=\"/work/assign/";
output += runtime.suppressValue(runtime.memberLookup((t_15),"id"), env.opts.autoescape);
output += "\"><input type=\"hidden\" name=\"show\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "show"), env.opts.autoescape);
output += "\"><input type=\"hidden\" name=\"scope\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "scope"), env.opts.autoescape);
output += "\">\n<select name=\"appraiser_id\" aria-label=\"평가사\" required><option value=\"\">평가사 선택</option>";
frame = frame.push();
var t_18 = runtime.memberLookup((t_15),"options");
if(t_18) {t_18 = runtime.fromIterator(t_18);
var t_16;
if(runtime.isArray(t_18)) {
var t_17 = t_18.length;
for(t_16=0; t_16 < t_18.length; t_16++) {
var t_19 = t_18[t_16][0];
frame.set("[object Object]", t_18[t_16][0]);
var t_20 = t_18[t_16][1];
frame.set("[object Object]", t_18[t_16][1]);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += "<option value=\"";
output += runtime.suppressValue(t_19, env.opts.autoescape);
output += "\" ";
output += runtime.suppressValue((t_19 == runtime.memberLookup((t_15),"appraiser_id")?"selected":""), env.opts.autoescape);
output += ">";
output += runtime.suppressValue(t_20, env.opts.autoescape);
output += "</option>";
;
}
} else {
t_16 = -1;
var t_17 = runtime.keys(t_18).length;
for(var t_21 in t_18) {
t_16++;
var t_22 = t_18[t_21];
frame.set("k", t_21);
frame.set("t", t_22);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += "<option value=\"";
output += runtime.suppressValue(t_21, env.opts.autoescape);
output += "\" ";
output += runtime.suppressValue((t_21 == runtime.memberLookup((t_15),"appraiser_id")?"selected":""), env.opts.autoescape);
output += ">";
output += runtime.suppressValue(t_22, env.opts.autoescape);
output += "</option>";
;
}
}
}
frame = frame.pop();
output += "</select><input type=\"date\" name=\"due_date\" aria-label=\"마감일\" title=\"마감일\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"due_date") || "", env.opts.autoescape);
output += "\"><button class=\"btn sm\">배정</button></form>";
;
}
else {
output += "<span class=\"t-sub\">배정 권한 없음</span>";
;
}
output += "</td></tr>\n";
;
}
}
if (!t_13) {
output += "<tr><td colspan=\"8\" class=\"empty\">";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "show") == "waiting"?"배정을 기다리는 업무가 없습니다.":"배정된 진행 업무가 없습니다."), env.opts.autoescape);
output += "</td></tr>";
}
frame = frame.pop();
output += "</tbody></table></div>\n<div class=\"head\"><h2>평가사 현황</h2><form class=\"filter\" method=\"get\"><input type=\"hidden\" name=\"scope\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "scope"), env.opts.autoescape);
output += "\"><input type=\"hidden\" name=\"show\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "show"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue((lineno = 8, colno = 185, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["담당 지역","region",(lineno = 8, colno = 209, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "same"), "same", context, [runtime.contextOrFrameLookup(context, frame, "regions")])),runtime.contextOrFrameLookup(context, frame, "region"),runtime.makeKeywordArgs({"blank": "전체"})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 8, colno = 254, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["평가 가능 대상","target",(lineno = 8, colno = 281, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "same"), "same", context, [runtime.contextOrFrameLookup(context, frame, "targets")])),runtime.contextOrFrameLookup(context, frame, "target"),runtime.makeKeywordArgs({"blank": "전체"})])), env.opts.autoescape);
output += "<button class=\"btn line\">조회</button></form></div>\n<div class=\"tw\"><table><thead><tr><th>평가사</th><th>소속</th><th>담당 지역</th><th>평가 가능 대상</th><th>배정 희망</th><th class=\"n\">최근 7일 배정</th><th class=\"n\">진행 중</th><th class=\"n\">마감 초과</th><th class=\"n\">이번 달 완료</th></tr></thead><tbody>\n";
frame = frame.push();
var t_25 = runtime.contextOrFrameLookup(context, frame, "people");
if(t_25) {t_25 = runtime.fromIterator(t_25);
var t_24 = t_25.length;
for(var t_23=0; t_23 < t_25.length; t_23++) {
var t_26 = t_25[t_23];
frame.set("e", t_26);
frame.set("loop.index", t_23 + 1);
frame.set("loop.index0", t_23);
frame.set("loop.revindex", t_24 - t_23);
frame.set("loop.revindex0", t_24 - t_23 - 1);
frame.set("loop.first", t_23 === 0);
frame.set("loop.last", t_23 === t_24 - 1);
frame.set("loop.length", t_24);
output += "<tr><td class=\"nw\"><b>";
output += runtime.suppressValue(runtime.memberLookup((t_26),"name"), env.opts.autoescape);
output += "</b></td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_26),"department") || "-", env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(env.getFilter("join").call(context, runtime.memberLookup((t_26),"regions"),", ") || "-", env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(env.getFilter("join").call(context, runtime.memberLookup((t_26),"target_types"),", ") || "-", env.opts.autoescape);
output += "</td><td>";
if(runtime.memberLookup((t_26),"assign_pref")) {
output += "<span class=\"tag ";
output += runtime.suppressValue((runtime.memberLookup((t_26),"assign_pref") == "PAUSED"?"gray":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"ASSIGN_PREFS")),runtime.memberLookup((t_26),"assign_pref")), env.opts.autoescape);
output += "</span>";
;
}
else {
output += "보통";
;
}
output += "</td><td class=\"n\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((t_26),"load")),3), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((t_26),"load")),0), env.opts.autoescape);
output += "</td><td class=\"n ";
output += runtime.suppressValue((runtime.memberLookup((runtime.memberLookup((t_26),"load")),1)?"t-red":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((t_26),"load")),1), env.opts.autoescape);
output += "</td><td class=\"n\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((t_26),"load")),2), env.opts.autoescape);
output += "</td></tr>";
;
}
}
if (!t_24) {
output += "<tr><td colspan=\"9\" class=\"empty\">등록된 평가사가 없습니다. 관리자가 직원 관리에서 평가사로 등록할 수 있습니다.</td></tr>";
}
frame = frame.pop();
output += "</tbody></table></div>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["work/deadlines.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "work/deadlines.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "work/deadlines.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "work/deadlines.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 102;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><div><h1>마감 일정</h1><p>평가가 진행 중인 업무 기준 (홀딩·반려·취소 제외)</p></div><div class=\"tabs\"><a href=\"/work/deadlines\" class=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "scope") == "mine"?"on":""), env.opts.autoescape);
output += "\">내 업무</a><a href=\"/work/deadlines?scope=all\" class=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "scope") == "all"?"on":""), env.opts.autoescape);
output += "\">전체</a></div></div>\n<div class=\"stats\">";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "sections");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_12;
if(runtime.isArray(t_14)) {
var t_13 = t_14.length;
for(t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12][0];
frame.set("[object Object]", t_14[t_12][0]);
var t_16 = t_14[t_12][1];
frame.set("[object Object]", t_14[t_12][1]);
var t_17 = t_14[t_12][2];
frame.set("[object Object]", t_14[t_12][2]);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<div><span>";
output += runtime.suppressValue(t_15, env.opts.autoescape);
output += "</span><b class=\"";
output += runtime.suppressValue((t_16 == "red" && runtime.memberLookup((t_17),"length")?"t-red":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(env.getFilter("length").call(context, t_17), env.opts.autoescape);
output += "건</b></div>";
;
}
} else {
t_12 = -1;
var t_13 = runtime.keys(t_14).length;
for(var t_18 in t_14) {
t_12++;
var t_19 = t_14[t_18];
frame.set("t", t_18);
frame.set("color", t_19);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<div><span>";
output += runtime.suppressValue(t_18, env.opts.autoescape);
output += "</span><b class=\"";
output += runtime.suppressValue((t_19 == "red" && runtime.memberLookup((t_17),"length")?"t-red":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(env.getFilter("length").call(context, t_17), env.opts.autoescape);
output += "건</b></div>";
;
}
}
}
frame = frame.pop();
output += "</div>\n";
frame = frame.push();
var t_22 = runtime.contextOrFrameLookup(context, frame, "sections");
if(t_22) {t_22 = runtime.fromIterator(t_22);
var t_20;
if(runtime.isArray(t_22)) {
var t_21 = t_22.length;
for(t_20=0; t_20 < t_22.length; t_20++) {
var t_23 = t_22[t_20][0];
frame.set("[object Object]", t_22[t_20][0]);
var t_24 = t_22[t_20][1];
frame.set("[object Object]", t_22[t_20][1]);
var t_25 = t_22[t_20][2];
frame.set("[object Object]", t_22[t_20][2]);
frame.set("loop.index", t_20 + 1);
frame.set("loop.index0", t_20);
frame.set("loop.revindex", t_21 - t_20);
frame.set("loop.revindex0", t_21 - t_20 - 1);
frame.set("loop.first", t_20 === 0);
frame.set("loop.last", t_20 === t_21 - 1);
frame.set("loop.length", t_21);
if(runtime.memberLookup((t_25),"length")) {
output += "<div class=\"head\"><h2>";
output += runtime.suppressValue(t_23, env.opts.autoescape);
output += "</h2></div>\n<div class=\"tw\"><table><thead><tr><th>마감일</th><th>접수번호</th><th>의뢰인</th><th>소재지</th><th>고객담당</th><th>평가담당</th><th>상태</th></tr></thead><tbody>\n";
frame = frame.push();
var t_28 = t_25;
if(t_28) {t_28 = runtime.fromIterator(t_28);
var t_27 = t_28.length;
for(var t_26=0; t_26 < t_28.length; t_26++) {
var t_29 = t_28[t_26];
frame.set("c", t_29);
frame.set("loop.index", t_26 + 1);
frame.set("loop.index0", t_26);
frame.set("loop.revindex", t_27 - t_26);
frame.set("loop.revindex0", t_27 - t_26 - 1);
frame.set("loop.first", t_26 === 0);
frame.set("loop.last", t_26 === t_27 - 1);
frame.set("loop.length", t_27);
output += "<tr><td>";
output += runtime.suppressValue((lineno = 4, colno = 38, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"due"), "cell[\"due\"]", context, [t_29])), env.opts.autoescape);
output += "</td><td class=\"nw\"><a href=\"/work/cases/";
output += runtime.suppressValue(runtime.memberLookup((t_29),"id"), env.opts.autoescape);
output += "\"><b>";
output += runtime.suppressValue(runtime.memberLookup((t_29),"receipt_no"), env.opts.autoescape);
output += "</b></a></td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_29),"client_name"), env.opts.autoescape);
output += "</td><td class=\"addr\">";
output += runtime.suppressValue(runtime.memberLookup((t_29),"address") || "-", env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_29),"manager"), env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_29),"appraiser") || "미배정", env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue((lineno = 4, colno = 302, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"status"), "cell[\"status\"]", context, [t_29])), env.opts.autoescape);
output += "</td></tr>";
;
}
}
frame = frame.pop();
output += "</tbody></table></div>";
;
}
;
}
} else {
t_20 = -1;
var t_21 = runtime.keys(t_22).length;
for(var t_30 in t_22) {
t_20++;
var t_31 = t_22[t_30];
frame.set("t", t_30);
frame.set("color", t_31);
frame.set("loop.index", t_20 + 1);
frame.set("loop.index0", t_20);
frame.set("loop.revindex", t_21 - t_20);
frame.set("loop.revindex0", t_21 - t_20 - 1);
frame.set("loop.first", t_20 === 0);
frame.set("loop.last", t_20 === t_21 - 1);
frame.set("loop.length", t_21);
if(runtime.memberLookup((t_25),"length")) {
output += "<div class=\"head\"><h2>";
output += runtime.suppressValue(t_30, env.opts.autoescape);
output += "</h2></div>\n<div class=\"tw\"><table><thead><tr><th>마감일</th><th>접수번호</th><th>의뢰인</th><th>소재지</th><th>고객담당</th><th>평가담당</th><th>상태</th></tr></thead><tbody>\n";
frame = frame.push();
var t_34 = t_25;
if(t_34) {t_34 = runtime.fromIterator(t_34);
var t_33 = t_34.length;
for(var t_32=0; t_32 < t_34.length; t_32++) {
var t_35 = t_34[t_32];
frame.set("c", t_35);
frame.set("loop.index", t_32 + 1);
frame.set("loop.index0", t_32);
frame.set("loop.revindex", t_33 - t_32);
frame.set("loop.revindex0", t_33 - t_32 - 1);
frame.set("loop.first", t_32 === 0);
frame.set("loop.last", t_32 === t_33 - 1);
frame.set("loop.length", t_33);
output += "<tr><td>";
output += runtime.suppressValue((lineno = 4, colno = 38, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"due"), "cell[\"due\"]", context, [t_35])), env.opts.autoescape);
output += "</td><td class=\"nw\"><a href=\"/work/cases/";
output += runtime.suppressValue(runtime.memberLookup((t_35),"id"), env.opts.autoescape);
output += "\"><b>";
output += runtime.suppressValue(runtime.memberLookup((t_35),"receipt_no"), env.opts.autoescape);
output += "</b></a></td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_35),"client_name"), env.opts.autoescape);
output += "</td><td class=\"addr\">";
output += runtime.suppressValue(runtime.memberLookup((t_35),"address") || "-", env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_35),"manager"), env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_35),"appraiser") || "미배정", env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue((lineno = 4, colno = 302, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"status"), "cell[\"status\"]", context, [t_35])), env.opts.autoescape);
output += "</td></tr>";
;
}
}
frame = frame.pop();
output += "</tbody></table></div>";
;
}
;
}
}
}
frame = frame.pop();
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["work/detail.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "work/detail.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "work/detail.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "work/detail.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 102;
var output = "";
try {
var frame = frame.push(true);
var t_12;
t_12 = "/work/cases/" + "" + runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"id");
frame.set("u", t_12, true);
if(frame.topLevel) {
context.setVariable("u", t_12);
}
if(frame.topLevel) {
context.addExport("u", t_12);
}
var t_13;
t_13 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"locked");
frame.set("locked", t_13, true);
if(frame.topLevel) {
context.setVariable("locked", t_13);
}
if(frame.topLevel) {
context.addExport("locked", t_13);
}
var t_14;
t_14 = runtime.contextOrFrameLookup(context, frame, "c");
frame.set("f", t_14, true);
if(frame.topLevel) {
context.setVariable("f", t_14);
}
if(frame.topLevel) {
context.addExport("f", t_14);
}
output += "\n<div class=\"head\"><div><h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"client_name"), env.opts.autoescape);
output += "</h1><p>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"receipt_no"), env.opts.autoescape);
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"report_no")?" · 감정서번호 " + "" + runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"report_no"):""), env.opts.autoescape);
output += "</p></div>\n<div class=\"row\">";
output += runtime.suppressValue((lineno = 2, colno = 31, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"status"), "cell[\"status\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
if(runtime.contextOrFrameLookup(context, frame, "money") && !runtime.contextOrFrameLookup(context, frame, "locked")) {
output += "<a class=\"btn\" href=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "u"), env.opts.autoescape);
output += "/edit\">";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "editable")?"수정":"수수료 수정"), env.opts.autoescape);
output += "</a>";
;
}
output += "</div></div>\n";
if(runtime.contextOrFrameLookup(context, frame, "locked")) {
output += "<div class=\"msg warn\">정산이 확정되어 수정할 수 없는 업무입니다.</div>";
;
}
output += "\n";
if(!runtime.contextOrFrameLookup(context, frame, "editable")) {
output += "<p class=\"note\">조회만 가능한 업무입니다.";
output += runtime.suppressValue((!runtime.contextOrFrameLookup(context, frame, "private")?" 연락처와 수수료는 담당자와 권한 보유자에게만 표시됩니다.":""), env.opts.autoescape);
output += "</p><br>";
;
}
output += "\n<div class=\"stats\"><div><span>진행 상태</span><b>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"progress_label"), env.opts.autoescape);
output += "</b></div>";
if(runtime.contextOrFrameLookup(context, frame, "private")) {
output += "<div><span>입금 상태</span><b>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"payment_label"), env.opts.autoescape);
output += "</b></div>";
;
}
output += "<div><span>발송 상태</span><b>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"shipping_label"), env.opts.autoescape);
output += "</b></div>";
if(runtime.contextOrFrameLookup(context, frame, "private")) {
output += "<div><span>정산 상태</span><b>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"settlement_label"), env.opts.autoescape);
output += "</b></div>";
;
}
output += "</div>\n<div class=\"cols\">\n<section class=\"box\"><h2>기본 정보</h2><dl class=\"kv\">\n<dt>접수일</dt><dd>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"received_date"), env.opts.autoescape);
output += "</dd><dt>평가 유형</dt><dd>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"appraisal_type"), env.opts.autoescape);
output += "</dd><dt>연락처</dt><dd>";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "private")?(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"client_phone") || "-"):"비공개"), env.opts.autoescape);
output += "</dd>\n<dt>소재지</dt><dd>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"address") || "-", env.opts.autoescape);
output += "</dd><dt>평가 대상</dt><dd>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"target_type") || "-", env.opts.autoescape);
output += "</dd><dt>평가 목적</dt><dd>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"purpose") || "-", env.opts.autoescape);
output += "</dd><dt>평가 지역</dt><dd>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"region") || "-", env.opts.autoescape);
output += "</dd>\n<dt>고객담당자</dt><dd>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"manager"), env.opts.autoescape);
output += "</dd><dt>평가담당자</dt><dd>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"appraiser") || "미배정", env.opts.autoescape);
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"assigned_date")?" (배정일 " + "" + runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"assigned_date") + "" + ")":""), env.opts.autoescape);
output += "</dd>\n<dt>마감일</dt><dd>";
output += runtime.suppressValue((lineno = 11, colno = 27, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"due"), "cell[\"due\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"appraisal_days")?" (평가기한 " + "" + runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"appraisal_days") + "" + "일)":""), env.opts.autoescape);
output += "</dd><dt>평가금액</dt><dd class=\"n\">";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "private")?env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"appraised_value")):"비공개"), env.opts.autoescape);
output += "</dd><dt>평가완료일</dt><dd>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"completed_date") || "-", env.opts.autoescape);
output += "</dd><dt>발송일</dt><dd>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"shipped_date") || "-", env.opts.autoescape);
output += "</dd><dt>ARM 사용</dt><dd>";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"arm_used")?"사용":"미사용"), env.opts.autoescape);
output += "</dd>\n<dt>특이사항</dt><dd class=\"pre\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"notes") || "-", env.opts.autoescape);
output += "</dd></dl></section>\n<div>\n";
if(runtime.contextOrFrameLookup(context, frame, "private")) {
output += "<section class=\"box\"><h2>수수료</h2><dl class=\"kv\">\n<dt>순수수료</dt><dd class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"net_fee")), env.opts.autoescape);
output += "</dd><dt>여비·실비</dt><dd class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"expense")), env.opts.autoescape);
output += "</dd><dt>특용비</dt><dd class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"special_fee")), env.opts.autoescape);
output += "</dd><dt>부가가치세</dt><dd class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"vat")), env.opts.autoescape);
output += " (";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"TAX_TYPES")),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"tax_type")), env.opts.autoescape);
output += ")</dd><dt>총 청구금액</dt><dd class=\"n\"><b>";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"total")), env.opts.autoescape);
output += "원</b></dd>\n<dt>처리비</dt><dd class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"handling_fee")), env.opts.autoescape);
output += " <span class=\"t-sub\">(";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "handling_billed")?"청구금액 포함":"청구금액 별도"), env.opts.autoescape);
output += ")</span></dd><dt>현금특용비</dt><dd class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"cash_special")), env.opts.autoescape);
output += "</dd><dt>수납 방식</dt><dd>";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"PAYMENT_TERMS")),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"payment_terms")), env.opts.autoescape);
output += "</dd><dt>착수금 약정액</dt><dd class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"deposit_agreed")), env.opts.autoescape);
output += "</dd><dt>입금 합계</dt><dd class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"received_total")), env.opts.autoescape);
output += "원</dd><dt>미수금</dt><dd class=\"n ";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"unpaid")?"t-red":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"unpaid")), env.opts.autoescape);
output += "원";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"received_total") > runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"total")) {
output += " <span class=\"tag amber\">초과 입금 ";
output += runtime.suppressValue(env.getFilter("won").call(context, (runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"received_total") - runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"total"))), env.opts.autoescape);
output += "원</span>";
;
}
output += "</dd><dt>정산월</dt><dd>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "f")),"settlement_month") || "미지정", env.opts.autoescape);
output += "</dd></dl></section>";
;
}
output += "\n";
if(runtime.contextOrFrameLookup(context, frame, "editable") && !runtime.contextOrFrameLookup(context, frame, "locked")) {
output += "<section class=\"box\"><h2>상태 변경</h2>\n<form class=\"filter\" method=\"post\" action=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "u"), env.opts.autoescape);
output += "/progress\">";
output += runtime.suppressValue((lineno = 18, colno = 73, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["진행 상태","status",(lineno = 18, colno = 98, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"PROGRESS")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"progress_status")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 18, colno = 144, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["평가완료일","on",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"completed_date") || "",runtime.makeKeywordArgs({"type": "date","attrs": "title=\"평가 완료로 바꿀 때 사용, 비우면 오늘\""})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 18, colno = 250, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["사유·메모","memo"])), env.opts.autoescape);
output += "<button class=\"btn\">변경</button></form><br>\n<form class=\"filter\" method=\"post\" action=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "u"), env.opts.autoescape);
output += "/shipping\">";
output += runtime.suppressValue((lineno = 19, colno = 73, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["발송 상태","status",(lineno = 19, colno = 98, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"SHIPPING")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"shipping_status")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 19, colno = 144, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["발송일","on",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"shipped_date") || "",runtime.makeKeywordArgs({"type": "date","attrs": "title=\"발송 완료로 바꿀 때 사용, 비우면 오늘\""})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 19, colno = 246, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["메모","memo"])), env.opts.autoescape);
output += "<button class=\"btn\">변경</button></form>\n<p class=\"note\"><br>날짜를 비우면 오늘로 기록합니다. 입금 상태는 입금 내역에 따라 자동으로 바뀝니다.</p></section>";
;
}
output += "\n";
if(runtime.contextOrFrameLookup(context, frame, "ship") && !runtime.contextOrFrameLookup(context, frame, "editable") && !runtime.contextOrFrameLookup(context, frame, "locked")) {
output += "<section class=\"box\"><h2>발송 처리</h2><form class=\"filter\" method=\"post\" action=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "u"), env.opts.autoescape);
output += "/shipping\">";
output += runtime.suppressValue((lineno = 21, colno = 153, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["발송 상태","status",(lineno = 21, colno = 178, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"SHIPPING")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"shipping_status")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 21, colno = 224, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["발송일","on",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"shipped_date") || "",runtime.makeKeywordArgs({"type": "date"})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 21, colno = 286, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["메모","memo"])), env.opts.autoescape);
output += "<button class=\"btn\">변경</button></form></section>";
;
}
output += "\n</div></div>\n";
if(runtime.contextOrFrameLookup(context, frame, "private") || runtime.contextOrFrameLookup(context, frame, "ship")) {
var t_15;
t_15 = (runtime.contextOrFrameLookup(context, frame, "ship")?"":"disabled");
frame.set("dis", t_15, true);
if(frame.topLevel) {
context.setVariable("dis", t_15);
}
if(frame.topLevel) {
context.addExport("dis", t_15);
}
output += "<form class=\"box\" method=\"post\" action=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "u"), env.opts.autoescape);
output += "/delivery\"><h2>발송·증빙 정보</h2><div class=\"grid\">\n";
output += runtime.suppressValue((lineno = 24, colno = 12, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["PDF","pdf_status",(lineno = 24, colno = 39, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"PDF_STATUS")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"pdf_status"),runtime.makeKeywordArgs({"attrs": runtime.contextOrFrameLookup(context, frame, "dis")})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 24, colno = 93, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["메인 서명","main_signer",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"main_signer"),runtime.makeKeywordArgs({"attrs": runtime.contextOrFrameLookup(context, frame, "dis")})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 24, colno = 157, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["심사 서명","review_signer",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"review_signer"),runtime.makeKeywordArgs({"attrs": runtime.contextOrFrameLookup(context, frame, "dis")})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 24, colno = 225, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["수정 요청","revision_note",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"revision_note"),runtime.makeKeywordArgs({"attrs": runtime.contextOrFrameLookup(context, frame, "dis")})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 25, colno = 12, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["증빙 종류","tax_doc",(lineno = 25, colno = 38, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"TAX_DOCS")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"tax_doc"),runtime.makeKeywordArgs({"attrs": runtime.contextOrFrameLookup(context, frame, "dis")})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 25, colno = 88, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["증빙 발행","tax_doc_status",(lineno = 25, colno = 121, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"TAX_DOC_STATUS")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"tax_doc_status"),runtime.makeKeywordArgs({"attrs": runtime.contextOrFrameLookup(context, frame, "dis")})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 25, colno = 183, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["증빙 정보 (사업자번호·현금영수증 번호)","tax_doc_note",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"tax_doc_note"),runtime.makeKeywordArgs({"cls": "w2","attrs": runtime.contextOrFrameLookup(context, frame, "dis")})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 26, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["수취인","recipient_name",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"recipient_name"),runtime.makeKeywordArgs({"attrs": runtime.contextOrFrameLookup(context, frame, "dis")})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 26, colno = 79, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["수취인 연락처","recipient_phone",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"recipient_phone"),runtime.makeKeywordArgs({"type": "tel","attrs": runtime.contextOrFrameLookup(context, frame, "dis")})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 26, colno = 165, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["수취 주소","recipient_address",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"recipient_address"),runtime.makeKeywordArgs({"cls": "w2","attrs": runtime.contextOrFrameLookup(context, frame, "dis")})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 27, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["등기번호","tracking_no",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"tracking_no"),runtime.makeKeywordArgs({"attrs": runtime.contextOrFrameLookup(context, frame, "dis")})])), env.opts.autoescape);
if(runtime.contextOrFrameLookup(context, frame, "ship")) {
output += "<div class=\"w4\"><button class=\"btn line\">발송·증빙 정보 저장</button></div>";
;
}
output += "</div></form>";
;
}
output += "\n";
if(runtime.contextOrFrameLookup(context, frame, "private")) {
output += "<section class=\"box\" id=\"payments\"><h2>입금 내역</h2>\n<div class=\"tw\"><table><thead><tr><th>구분</th><th>입금일</th><th class=\"n\">금액</th><th>증빙</th><th>확인</th><th>메모</th><th></th></tr></thead><tbody>\n";
frame = frame.push();
var t_18 = runtime.contextOrFrameLookup(context, frame, "payments");
if(t_18) {t_18 = runtime.fromIterator(t_18);
var t_17 = t_18.length;
for(var t_16=0; t_16 < t_18.length; t_16++) {
var t_19 = t_18[t_16];
frame.set("p", t_19);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += "<tr><td>";
output += runtime.suppressValue(runtime.memberLookup((t_19),"kind"), env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_19),"date"), env.opts.autoescape);
output += "</td><td class=\"n\">";
if(runtime.memberLookup((t_19),"voided")) {
output += "<s>";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_19),"amount")), env.opts.autoescape);
output += "</s>";
;
}
else {
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_19),"amount")), env.opts.autoescape);
;
}
output += "</td>\n<td>";
frame = frame.push();
var t_22 = runtime.memberLookup((t_19),"files");
if(t_22) {t_22 = runtime.fromIterator(t_22);
var t_21 = t_22.length;
for(var t_20=0; t_20 < t_22.length; t_20++) {
var t_23 = t_22[t_20];
frame.set("a", t_23);
frame.set("loop.index", t_20 + 1);
frame.set("loop.index0", t_20);
frame.set("loop.revindex", t_21 - t_20);
frame.set("loop.revindex0", t_21 - t_20 - 1);
frame.set("loop.first", t_20 === 0);
frame.set("loop.last", t_20 === t_21 - 1);
frame.set("loop.length", t_21);
output += "<a href=\"/work/files/";
output += runtime.suppressValue(runtime.memberLookup((t_23),"id"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_23),"name"), env.opts.autoescape);
output += "</a> ";
;
}
}
if (!t_21) {
output += "-";
}
frame = frame.pop();
output += "</td>\n<td>";
if(runtime.memberLookup((t_19),"voided")) {
output += "<span class=\"tag gray\">취소됨</span>";
;
}
else {
if(runtime.memberLookup((t_19),"verified")) {
output += "<span class=\"tag green\">확인 ";
output += runtime.suppressValue(runtime.memberLookup((t_19),"verified"), env.opts.autoescape);
output += "</span>";
;
}
else {
output += "<span class=\"tag amber\">확인 전</span>";
;
}
;
}
output += "</td><td>";
output += runtime.suppressValue((runtime.memberLookup((t_19),"voided")?runtime.memberLookup((t_19),"void_reason"):runtime.memberLookup((t_19),"memo")), env.opts.autoescape);
output += "</td>\n<td>";
if(!runtime.memberLookup((t_19),"voided") && runtime.contextOrFrameLookup(context, frame, "money") && !runtime.contextOrFrameLookup(context, frame, "locked")) {
output += "<div class=\"row right\">\n";
if((lineno = 34, colno = 9, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "can"), "can", context, ["accounting.manage"]))) {
output += "<form method=\"post\" action=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "u"), env.opts.autoescape);
output += "/payments/";
output += runtime.suppressValue(runtime.memberLookup((t_19),"id"), env.opts.autoescape);
output += "/verify\"><input type=\"hidden\" name=\"ok\" value=\"";
output += runtime.suppressValue((runtime.memberLookup((t_19),"verified")?"":"1"), env.opts.autoescape);
output += "\"><button class=\"btn line sm\">";
output += runtime.suppressValue((runtime.memberLookup((t_19),"verified")?"확인 해제":"증빙 확인"), env.opts.autoescape);
output += "</button></form>";
;
}
output += "\n";
if(!runtime.memberLookup((t_19),"verified") || (lineno = 35, colno = 27, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "can"), "can", context, ["accounting.manage"]))) {
output += "<form class=\"row\" method=\"post\" action=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "u"), env.opts.autoescape);
output += "/payments/";
output += runtime.suppressValue(runtime.memberLookup((t_19),"id"), env.opts.autoescape);
output += "/void\"><input class=\"mini\" name=\"reason\" placeholder=\"취소 사유\" aria-label=\"취소 사유\" required><button class=\"btn danger sm\" data-confirm=\"이 입금을 취소 처리할까요?\">입금 취소</button></form>";
;
}
output += "</div>";
;
}
output += "</td></tr>\n";
;
}
}
if (!t_17) {
output += "<tr><td colspan=\"7\" class=\"empty\">등록된 입금이 없습니다.</td></tr>";
}
frame = frame.pop();
output += "</tbody></table></div>\n";
if(runtime.contextOrFrameLookup(context, frame, "money") && !runtime.contextOrFrameLookup(context, frame, "locked")) {
output += "<br><form class=\"filter\" method=\"post\" enctype=\"multipart/form-data\" action=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "u"), env.opts.autoescape);
output += "/payments\">";
output += runtime.suppressValue((lineno = 37, colno = 136, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["구분","kind",(lineno = 37, colno = 156, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"PAYMENT_KINDS")])),(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"deposit")?"BALANCE":"DEPOSIT")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 37, colno = 227, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"money"), "ui[\"money\"]", context, ["입금액","amount",runtime.makeKeywordArgs({"attrs": "required"})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 37, colno = 276, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["입금일","paid_date",runtime.contextOrFrameLookup(context, frame, "today"),runtime.makeKeywordArgs({"type": "date","req": true})])), env.opts.autoescape);
output += "\n<label class=\"f wide\"><span>입금 증빙</span><input type=\"file\" name=\"file\"></label>";
output += runtime.suppressValue((lineno = 38, colno = 90, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["메모","memo"])), env.opts.autoescape);
output += "<button class=\"btn\">입금 등록</button></form>";
;
}
output += "</section>\n<section class=\"box\"><h2>첨부파일</h2>";
frame = frame.push();
var t_26 = runtime.contextOrFrameLookup(context, frame, "files");
if(t_26) {t_26 = runtime.fromIterator(t_26);
var t_25 = t_26.length;
for(var t_24=0; t_24 < t_26.length; t_24++) {
var t_27 = t_26[t_24];
frame.set("a", t_27);
frame.set("loop.index", t_24 + 1);
frame.set("loop.index0", t_24);
frame.set("loop.revindex", t_25 - t_24);
frame.set("loop.revindex0", t_25 - t_24 - 1);
frame.set("loop.first", t_24 === 0);
frame.set("loop.last", t_24 === t_25 - 1);
frame.set("loop.length", t_25);
output += "<p><a href=\"/work/files/";
output += runtime.suppressValue(runtime.memberLookup((t_27),"id"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_27),"name"), env.opts.autoescape);
output += "</a> <span class=\"t-sub\">";
output += runtime.suppressValue(env.getFilter("comma").call(context, runtime.memberLookup((t_27),"kb")), env.opts.autoescape);
output += "KB · ";
output += runtime.suppressValue(runtime.memberLookup((t_27),"at"), env.opts.autoescape);
output += "</span></p>";
;
}
}
if (!t_25) {
output += "<p class=\"t-sub\">첨부파일이 없습니다.</p>";
}
frame = frame.pop();
output += "\n";
if(runtime.contextOrFrameLookup(context, frame, "money") && !runtime.contextOrFrameLookup(context, frame, "locked")) {
output += "<br><form class=\"filter\" method=\"post\" enctype=\"multipart/form-data\" action=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "u"), env.opts.autoescape);
output += "/files\"><label class=\"f wide\"><span>파일</span><input type=\"file\" name=\"file\" required></label>";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"live")) {
output += "<label class=\"f wide\"><span>연결할 입금</span><select name=\"payment_id\"><option value=\"\">연결 안 함</option>";
frame = frame.push();
var t_30 = runtime.contextOrFrameLookup(context, frame, "payments");
if(t_30) {t_30 = runtime.fromIterator(t_30);
var t_29 = t_30.length;
for(var t_28=0; t_28 < t_30.length; t_28++) {
var t_31 = t_30[t_28];
frame.set("p", t_31);
frame.set("loop.index", t_28 + 1);
frame.set("loop.index0", t_28);
frame.set("loop.revindex", t_29 - t_28);
frame.set("loop.revindex0", t_29 - t_28 - 1);
frame.set("loop.first", t_28 === 0);
frame.set("loop.last", t_28 === t_29 - 1);
frame.set("loop.length", t_29);
if(!runtime.memberLookup((t_31),"voided")) {
output += "<option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_31),"id"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_31),"kind"), env.opts.autoescape);
output += " ";
output += runtime.suppressValue(runtime.memberLookup((t_31),"date"), env.opts.autoescape);
output += " ";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_31),"amount")), env.opts.autoescape);
output += "원</option>";
;
}
;
}
}
frame = frame.pop();
output += "</select></label>";
;
}
output += "<button class=\"btn line\">첨부</button></form>";
;
}
output += "</section>";
;
}
output += "\n";
if(runtime.contextOrFrameLookup(context, frame, "private")) {
output += "<section class=\"box\"><h2>정산</h2><dl class=\"kv\"><dt>정산 상태</dt><dd>";
output += runtime.suppressValue((lineno = 41, colno = 95, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"settle"), "cell[\"settle\"]", context, [runtime.contextOrFrameLookup(context, frame, "c")])), env.opts.autoescape);
output += "</dd>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"settlement_status") == "NONE") {
output += "<dt>미충족 조건</dt><dd>";
output += runtime.suppressValue(env.getFilter("join").call(context, runtime.contextOrFrameLookup(context, frame, "missing"),", "), env.opts.autoescape);
output += "</dd>";
;
}
output += "\n";
if(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "pay")),"reasons")),"length")) {
output += "<dt>정산금액</dt><dd><span class=\"tag gray\">미설정</span> ";
output += runtime.suppressValue(env.getFilter("join").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "pay")),"reasons"),", "), env.opts.autoescape);
output += "</dd>";
;
}
else {
output += "<dt>법인 공제금액</dt><dd class=\"n\">";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "pay")),"corp")), env.opts.autoescape);
output += "원</dd>";
frame = frame.push();
var t_34 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "pay")),"shares");
if(t_34) {t_34 = runtime.fromIterator(t_34);
var t_33 = t_34.length;
for(var t_32=0; t_32 < t_34.length; t_32++) {
var t_35 = t_34[t_32];
frame.set("s", t_35);
frame.set("loop.index", t_32 + 1);
frame.set("loop.index0", t_32);
frame.set("loop.revindex", t_33 - t_32);
frame.set("loop.revindex0", t_33 - t_32 - 1);
frame.set("loop.first", t_32 === 0);
frame.set("loop.last", t_32 === t_33 - 1);
frame.set("loop.length", t_33);
output += "<dt>";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"SHARE_ROLES")),runtime.memberLookup((t_35),"role")), env.opts.autoescape);
output += "</dt><dd class=\"n\">";
output += runtime.suppressValue(runtime.memberLookup((t_35),"name"), env.opts.autoescape);
output += " ";
output += runtime.suppressValue(env.getFilter("won").call(context, runtime.memberLookup((t_35),"amount")), env.opts.autoescape);
output += "원 (배분율 ";
output += runtime.suppressValue(runtime.memberLookup((t_35),"rate"), env.opts.autoescape);
output += "%)";
if(runtime.memberLookup((runtime.memberLookup((t_35),"items")),"length") > 1) {
output += "<br><span class=\"t-sub\">";
frame = frame.push();
var t_38 = runtime.memberLookup((t_35),"items");
if(t_38) {t_38 = runtime.fromIterator(t_38);
var t_36;
if(runtime.isArray(t_38)) {
var t_37 = t_38.length;
for(t_36=0; t_36 < t_38.length; t_36++) {
var t_39 = t_38[t_36][0];
frame.set("[object Object]", t_38[t_36][0]);
var t_40 = t_38[t_36][1];
frame.set("[object Object]", t_38[t_36][1]);
frame.set("loop.index", t_36 + 1);
frame.set("loop.index0", t_36);
frame.set("loop.revindex", t_37 - t_36);
frame.set("loop.revindex0", t_37 - t_36 - 1);
frame.set("loop.first", t_36 === 0);
frame.set("loop.last", t_36 === t_37 - 1);
frame.set("loop.length", t_37);
output += runtime.suppressValue(t_39, env.opts.autoescape);
output += " ";
output += runtime.suppressValue(env.getFilter("won").call(context, t_40), env.opts.autoescape);
output += runtime.suppressValue((!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"last")?" + ":""), env.opts.autoescape);
;
}
} else {
t_36 = -1;
var t_37 = runtime.keys(t_38).length;
for(var t_41 in t_38) {
t_36++;
var t_42 = t_38[t_41];
frame.set("k", t_41);
frame.set("v", t_42);
frame.set("loop.index", t_36 + 1);
frame.set("loop.index0", t_36);
frame.set("loop.revindex", t_37 - t_36);
frame.set("loop.revindex0", t_37 - t_36 - 1);
frame.set("loop.first", t_36 === 0);
frame.set("loop.last", t_36 === t_37 - 1);
frame.set("loop.length", t_37);
output += runtime.suppressValue(t_41, env.opts.autoescape);
output += " ";
output += runtime.suppressValue(env.getFilter("won").call(context, t_42), env.opts.autoescape);
output += runtime.suppressValue((!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"last")?" + ":""), env.opts.autoescape);
;
}
}
}
frame = frame.pop();
output += "</span>";
;
}
output += "</dd>";
;
}
}
frame = frame.pop();
;
}
output += "</dl>\n";
if((lineno = 44, colno = 9, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "can"), "can", context, ["accounting.manage"])) && !runtime.contextOrFrameLookup(context, frame, "locked")) {
output += "<br><form class=\"filter\" method=\"post\" action=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "u"), env.opts.autoescape);
output += "/rates\">";
output += runtime.suppressValue((lineno = 44, colno = 121, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["고객담당자 배분율(%)","customer_rate",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "rates")),"customer"),runtime.makeKeywordArgs({"cls": "wide","attrs": "inputmode=\"decimal\" placeholder=\"기본값 " + "" + (runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "rates")),"d_customer") || "미설정") + "" + "\""})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 44, colno = 279, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["평가담당자 배분율(%)","appraiser_rate",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "rates")),"appraiser"),runtime.makeKeywordArgs({"cls": "wide","attrs": "inputmode=\"decimal\" placeholder=\"기본값 " + "" + (runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "rates")),"d_appraiser") || "미설정") + "" + "\""})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 44, colno = 440, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"money"), "ui[\"money\"]", context, ["고객담당자 인센티브(원)","incentive",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "rates")),"incentive"),runtime.makeKeywordArgs({"cls": "wide"})])), env.opts.autoescape);
output += "<button class=\"btn line\">이 업무 정산 기준 저장</button></form>";
;
}
output += "</section>";
;
}
output += "\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "user")),"is_admin")) {
output += "<section class=\"box\"><h2>업무별 수정 권한</h2><p class=\"note\">담당자가 아닌 직원에게 이 업무의 조회·수정을 허용합니다.</p><div class=\"row\">\n";
frame = frame.push();
var t_45 = runtime.contextOrFrameLookup(context, frame, "grants");
if(t_45) {t_45 = runtime.fromIterator(t_45);
var t_44 = t_45.length;
for(var t_43=0; t_43 < t_45.length; t_43++) {
var t_46 = t_45[t_43];
frame.set("g", t_46);
frame.set("loop.index", t_43 + 1);
frame.set("loop.index0", t_43);
frame.set("loop.revindex", t_44 - t_43);
frame.set("loop.revindex0", t_44 - t_43 - 1);
frame.set("loop.first", t_43 === 0);
frame.set("loop.last", t_43 === t_44 - 1);
frame.set("loop.length", t_44);
output += "<form method=\"post\" action=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "u"), env.opts.autoescape);
output += "/grants\"><input type=\"hidden\" name=\"employee_id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_46),0), env.opts.autoescape);
output += "\"><button class=\"btn line sm\">";
output += runtime.suppressValue(runtime.memberLookup((t_46),1), env.opts.autoescape);
output += " 권한 회수</button></form>";
;
}
}
frame = frame.pop();
output += "\n<form class=\"row\" method=\"post\" action=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "u"), env.opts.autoescape);
output += "/grants\"><input type=\"hidden\" name=\"on\" value=\"1\"><select name=\"employee_id\" aria-label=\"직원\" required><option value=\"\">직원 선택</option>";
frame = frame.push();
var t_49 = runtime.contextOrFrameLookup(context, frame, "staff");
if(t_49) {t_49 = runtime.fromIterator(t_49);
var t_47;
if(runtime.isArray(t_49)) {
var t_48 = t_49.length;
for(t_47=0; t_47 < t_49.length; t_47++) {
var t_50 = t_49[t_47][0];
frame.set("[object Object]", t_49[t_47][0]);
var t_51 = t_49[t_47][1];
frame.set("[object Object]", t_49[t_47][1]);
frame.set("loop.index", t_47 + 1);
frame.set("loop.index0", t_47);
frame.set("loop.revindex", t_48 - t_47);
frame.set("loop.revindex0", t_48 - t_47 - 1);
frame.set("loop.first", t_47 === 0);
frame.set("loop.last", t_47 === t_48 - 1);
frame.set("loop.length", t_48);
output += "<option value=\"";
output += runtime.suppressValue(t_50, env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_51, env.opts.autoescape);
output += "</option>";
;
}
} else {
t_47 = -1;
var t_48 = runtime.keys(t_49).length;
for(var t_52 in t_49) {
t_47++;
var t_53 = t_49[t_52];
frame.set("k", t_52);
frame.set("t", t_53);
frame.set("loop.index", t_47 + 1);
frame.set("loop.index0", t_47);
frame.set("loop.revindex", t_48 - t_47);
frame.set("loop.revindex0", t_48 - t_47 - 1);
frame.set("loop.first", t_47 === 0);
frame.set("loop.last", t_47 === t_48 - 1);
frame.set("loop.length", t_48);
output += "<option value=\"";
output += runtime.suppressValue(t_52, env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_53, env.opts.autoescape);
output += "</option>";
;
}
}
}
frame = frame.pop();
output += "</select><button class=\"btn line sm\">권한 부여</button></form></div></section>";
;
}
output += "\n<section class=\"box\"><h2>변경 이력</h2><div class=\"tw\"><table><thead><tr><th>일시</th><th>직원</th><th>작업</th><th>항목</th><th>변경 전</th><th>변경 후</th><th>비고</th></tr></thead><tbody>\n";
frame = frame.push();
var t_56 = runtime.contextOrFrameLookup(context, frame, "logs");
if(t_56) {t_56 = runtime.fromIterator(t_56);
var t_55 = t_56.length;
for(var t_54=0; t_54 < t_56.length; t_54++) {
var t_57 = t_56[t_54];
frame.set("l", t_57);
frame.set("loop.index", t_54 + 1);
frame.set("loop.index0", t_54);
frame.set("loop.revindex", t_55 - t_54);
frame.set("loop.revindex0", t_55 - t_54 - 1);
frame.set("loop.first", t_54 === 0);
frame.set("loop.last", t_54 === t_55 - 1);
frame.set("loop.length", t_55);
output += "<tr><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_57),0), env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_57),1), env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_57),2), env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_57),3), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_57),4), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_57),5), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_57),6), env.opts.autoescape);
output += "</td></tr>";
;
}
}
frame = frame.pop();
output += "</tbody></table></div></section>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["work/form.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "work/form.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "work/form.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "work/form.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
var macro_t_10 = runtime.makeMacro(
["name", "label", "values", "cur"], 
["req"], 
function (l_name, l_label, l_values, l_cur, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("name", l_name);
frame.set("label", l_label);
frame.set("values", l_values);
frame.set("cur", l_cur);
frame.set("req", Object.prototype.hasOwnProperty.call(kwargs, "req") ? kwargs["req"] : false);var t_11 = "";t_11 += runtime.suppressValue((lineno = 0, colno = 164, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, [l_label,l_name,(lineno = 0, colno = 182, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "same"), "same", context, [l_values,l_cur])),l_cur,runtime.makeKeywordArgs({"blank": "선택","req": runtime.contextOrFrameLookup(context, frame, "req")})])), env.opts.autoescape);
;
frame = callerFrame;
return new runtime.SafeString(t_11);
});
context.addExport("opts");
context.setVariable("opts", macro_t_10);
output += "\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
output += t_12;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><div><h1>";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "c")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"receipt_no") + "" + " 수정":"신규 접수"), env.opts.autoescape);
output += "</h1><p>";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "money_only")?"회계 권한으로 수수료 정보만 수정할 수 있습니다.":"* 표시는 필수 항목입니다."), env.opts.autoescape);
output += "</p></div></div>\n<form method=\"post\" enctype=\"multipart/form-data\" id=\"case-form\" data-vat-mode=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"vat_mode"), env.opts.autoescape);
output += "\" data-vat-rate=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"vat_rate") || "", env.opts.autoescape);
output += "\" data-vat-handling=\"";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"vat_include_handling")?"1":""), env.opts.autoescape);
output += "\" data-billed=\"";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"handling_billed")?"1":""), env.opts.autoescape);
output += "\" data-received=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "c")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"received_total"):0), env.opts.autoescape);
output += "\">\n";
if(runtime.contextOrFrameLookup(context, frame, "c")) {
output += "<input type=\"hidden\" name=\"version\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"version"), env.opts.autoescape);
output += "\">";
;
}
output += "\n";
if(!runtime.contextOrFrameLookup(context, frame, "money_only")) {
output += "<section class=\"box\"><h2>기본 정보</h2><div class=\"grid\">\n<label class=\"f\"><span>접수번호</span><input value=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "c")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"receipt_no"):"저장 시 자동 생성"), env.opts.autoescape);
output += "\" readonly></label>\n";
output += runtime.suppressValue((lineno = 6, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["감정서번호","report_no",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"report_no")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 6, colno = 60, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["접수일","received_date",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"received_date"),runtime.makeKeywordArgs({"type": "date","req": true})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 7, colno = 7, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "opts"), "opts", context, ["appraisal_type","평가 유형",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"appraisal_types"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"appraisal_type"),true])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 8, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["업체명 또는 의뢰인명","client_name",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"client_name"),runtime.makeKeywordArgs({"cls": "w2","req": true})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 8, colno = 90, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["연락처","client_phone",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"client_phone"),runtime.makeKeywordArgs({"type": "tel"})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 9, colno = 7, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "opts"), "opts", context, ["region","평가 지역",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"regions"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"region")])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 10, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["평가 대상 소재지","address",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"address"),runtime.makeKeywordArgs({"cls": "w2"})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 11, colno = 7, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "opts"), "opts", context, ["target_type","평가 대상",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"target_types"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"target_type"),true])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 11, colno = 81, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "opts"), "opts", context, ["purpose","평가 목적",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"purposes"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"purpose")])), env.opts.autoescape);
output += "\n";
var t_14;
t_14 = (runtime.contextOrFrameLookup(context, frame, "lock_staff")?"disabled":"");
frame.set("lock", t_14, true);
if(frame.topLevel) {
context.setVariable("lock", t_14);
}
if(frame.topLevel) {
context.addExport("lock", t_14);
}
output += "\n";
output += runtime.suppressValue((lineno = 13, colno = 12, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["고객담당자","customer_manager_id",runtime.contextOrFrameLookup(context, frame, "managers"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"customer_manager_id"),runtime.makeKeywordArgs({"blank": "선택","req": !runtime.contextOrFrameLookup(context, frame, "lock_staff"),"attrs": runtime.contextOrFrameLookup(context, frame, "lock")})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 14, colno = 12, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["평가담당자","appraiser_id",runtime.contextOrFrameLookup(context, frame, "appraisers"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"appraiser_id"),runtime.makeKeywordArgs({"blank": "미배정","attrs": runtime.contextOrFrameLookup(context, frame, "lock")})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 15, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["배정일","assigned_date",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"assigned_date"),runtime.makeKeywordArgs({"type": "date","hint": (runtime.contextOrFrameLookup(context, frame, "c")?"":"비우면 배정 시 오늘 날짜")})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 15, colno = 115, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["평가기한(일)","appraisal_days",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"appraisal_days"),runtime.makeKeywordArgs({"type": "number","attrs": "min=\"0\" max=\"365\""})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 15, colno = 218, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["마감일","due_date",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"due_date"),runtime.makeKeywordArgs({"type": "date","hint": "비우면 배정일 + 평가기한"})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 15, colno = 299, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"money"), "ui[\"money\"]", context, ["평가금액","appraised_value",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"appraised_value")])), env.opts.autoescape);
output += "\n<div class=\"w4\"><label class=\"chk\"><input type=\"checkbox\" name=\"arm_used\" value=\"1\" ";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"arm_used")?"checked":""), env.opts.autoescape);
output += ">ARM 사용</label></div>\n<label class=\"f w4\"><span>특이사항</span><textarea name=\"notes\" rows=\"3\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"notes") || "", env.opts.autoescape);
output += "</textarea></label></div></section>";
;
}
output += "\n<section class=\"box\"><h2>수수료 정보</h2><p class=\"note\">여기 입력한 금액이 회계 메뉴에 그대로 반영됩니다. ";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "conf")),"handling_billed")?"처리비는 총 청구금액에 포함됩니다.":"처리비는 평가담당자 처리비(내부 지급액)로 총 청구금액에 포함되지 않습니다."), env.opts.autoescape);
output += " 없으면 0을 입력하세요.</p><div class=\"grid\">\n";
output += runtime.suppressValue((lineno = 19, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"money"), "ui[\"money\"]", context, ["순수수료","net_fee",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"net_fee")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 19, colno = 55, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"money"), "ui[\"money\"]", context, ["여비·실비","expense",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"expense"),runtime.makeKeywordArgs({"hint": "여비, 공부발급비, 물건조사비 등"})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 19, colno = 127, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"money"), "ui[\"money\"]", context, ["특용비","special_fee",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"special_fee")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 19, colno = 178, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"money"), "ui[\"money\"]", context, ["처리비","handling_fee",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"handling_fee")])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 20, colno = 12, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["과세 여부","tax_type",(lineno = 20, colno = 39, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"TAX_TYPES")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"tax_type") || "UNSET"])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 20, colno = 90, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"money"), "ui[\"money\"]", context, ["부가가치세","vat",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"vat"),runtime.makeKeywordArgs({"hint": runtime.contextOrFrameLookup(context, frame, "vat_hint")})])), env.opts.autoescape);
output += "\n<label class=\"f\"><span>총 청구금액 (자동)</span><input class=\"money\" id=\"total\" readonly></label>\n";
output += runtime.suppressValue((lineno = 22, colno = 12, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["수납 방식","payment_terms",(lineno = 22, colno = 44, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"PAYMENT_TERMS")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"payment_terms") || ""])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 22, colno = 99, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"money"), "ui[\"money\"]", context, ["현금특용비","cash_special",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"cash_special"),runtime.makeKeywordArgs({"hint": "총 청구금액에 포함되지 않음"})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 22, colno = 178, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"money"), "ui[\"money\"]", context, ["착수금 약정액","deposit_agreed",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"deposit_agreed")])), env.opts.autoescape);
output += "\n<label class=\"f\"><span>미수금 (자동)</span><input class=\"money\" id=\"unpaid\" readonly></label>\n";
output += runtime.suppressValue((lineno = 24, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["정산월","settlement_month",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),"settlement_month"),runtime.makeKeywordArgs({"type": "month"})])), env.opts.autoescape);
output += "</div></section>\n";
if(!runtime.contextOrFrameLookup(context, frame, "c")) {
output += "<section class=\"box\"><h2>입금 정보</h2><p class=\"note\">이미 입금된 경우에만 입력합니다. 이후 입금은 업무 상세 화면에서 등록합니다.</p><div class=\"grid\">\n";
frame = frame.push();
var t_17 = [["deposit","착수금"],["balance","잔금"]];
if(t_17) {t_17 = runtime.fromIterator(t_17);
var t_15;
if(runtime.isArray(t_17)) {
var t_16 = t_17.length;
for(t_15=0; t_15 < t_17.length; t_15++) {
var t_18 = t_17[t_15][0];
frame.set("[object Object]", t_17[t_15][0]);
var t_19 = t_17[t_15][1];
frame.set("[object Object]", t_17[t_15][1]);
frame.set("loop.index", t_15 + 1);
frame.set("loop.index0", t_15);
frame.set("loop.revindex", t_16 - t_15);
frame.set("loop.revindex0", t_16 - t_15 - 1);
frame.set("loop.first", t_15 === 0);
frame.set("loop.last", t_15 === t_16 - 1);
frame.set("loop.length", t_16);
output += runtime.suppressValue((lineno = 26, colno = 67, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"money"), "ui[\"money\"]", context, ["실제 " + "" + t_19 + "" + " 입금액",t_18 + "" + "_amount",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),t_18 + "" + "_amount")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 26, colno = 138, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, [t_19 + "" + " 입금일",t_18 + "" + "_date",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),t_18 + "" + "_date"),runtime.makeKeywordArgs({"type": "date"})])), env.opts.autoescape);
output += "\n<label class=\"f w2\"><span>";
output += runtime.suppressValue(t_19, env.opts.autoescape);
output += " 입금 증빙</span><input type=\"file\" name=\"";
output += runtime.suppressValue(t_18, env.opts.autoescape);
output += "_file\"></label>";
;
}
} else {
t_15 = -1;
var t_16 = runtime.keys(t_17).length;
for(var t_20 in t_17) {
t_15++;
var t_21 = t_17[t_20];
frame.set("key", t_20);
frame.set("t", t_21);
frame.set("loop.index", t_15 + 1);
frame.set("loop.index0", t_15);
frame.set("loop.revindex", t_16 - t_15);
frame.set("loop.revindex0", t_16 - t_15 - 1);
frame.set("loop.first", t_15 === 0);
frame.set("loop.last", t_15 === t_16 - 1);
frame.set("loop.length", t_16);
output += runtime.suppressValue((lineno = 26, colno = 67, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"money"), "ui[\"money\"]", context, ["실제 " + "" + t_21 + "" + " 입금액",t_20 + "" + "_amount",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),t_20 + "" + "_amount")])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 26, colno = 138, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, [t_21 + "" + " 입금일",t_20 + "" + "_date",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "v")),t_20 + "" + "_date"),runtime.makeKeywordArgs({"type": "date"})])), env.opts.autoescape);
output += "\n<label class=\"f w2\"><span>";
output += runtime.suppressValue(t_21, env.opts.autoescape);
output += " 입금 증빙</span><input type=\"file\" name=\"";
output += runtime.suppressValue(t_20, env.opts.autoescape);
output += "_file\"></label>";
;
}
}
}
frame = frame.pop();
output += "</div></section>\n";
;
}
else {
output += "<p class=\"note\">입금 등록과 증빙 첨부는 업무 상세 화면에서 합니다.</p><br>";
;
}
output += "\n<div class=\"row\"><button class=\"btn\">";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "c")?"저장":"접수 등록"), env.opts.autoescape);
output += "</button><a class=\"btn line\" href=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "c")?"/work/cases/" + "" + runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"id"):"/work"), env.opts.autoescape);
output += "\">취소</a></div></form>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["work/list.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "work/list.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("ui.html", false, "work/list.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
context.setVariable("ui", t_4);
env.getTemplate("cells.html", false, "work/list.html", false, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
t_7.getExported(context.getVariables(), frame, function(t_9,t_7) {
if(t_9) { cb(t_9); return; }
context.setVariable("cell", t_7);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
output += "\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 102;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"head\"><div><h1>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "title"), env.opts.autoescape);
output += "</h1><p>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "desc"), env.opts.autoescape);
output += "</p></div><a class=\"btn\" href=\"/work/new\">신규 접수</a></div>\n<form class=\"box filter\" method=\"get\">";
if(runtime.contextOrFrameLookup(context, frame, "tab")) {
output += "<input type=\"hidden\" name=\"tab\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "tab"), env.opts.autoescape);
output += "\">";
;
}
output += "\n";
output += runtime.suppressValue((lineno = 2, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["검색","q",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "q")),"q"),runtime.makeKeywordArgs({"type": "search","cls": "wide","attrs": "placeholder=\"감정서번호, 의뢰인, 소재지\""})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 3, colno = 12, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["담당자","staff",runtime.contextOrFrameLookup(context, frame, "staff"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "q")),"staff"),runtime.makeKeywordArgs({"blank": "전체"})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 4, colno = 12, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["상태","status",(lineno = 4, colno = 33, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "same"), "same", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"OVERALL")])),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "q")),"status"),runtime.makeKeywordArgs({"blank": "전체"})])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 5, colno = 12, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"select"), "ui[\"select\"]", context, ["기간 기준","basis",runtime.contextOrFrameLookup(context, frame, "basis"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "q")),"basis") || "received"])), env.opts.autoescape);
output += "\n";
output += runtime.suppressValue((lineno = 6, colno = 11, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["시작일","from",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "q")),"from"),runtime.makeKeywordArgs({"type": "date"})])), env.opts.autoescape);
output += runtime.suppressValue((lineno = 6, colno = 61, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ui")),"input"), "ui[\"input\"]", context, ["종료일","to",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "q")),"to"),runtime.makeKeywordArgs({"type": "date"})])), env.opts.autoescape);
output += "\n<button class=\"btn\">조회</button><a class=\"btn line\" href=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "path"), env.opts.autoescape);
output += "\">초기화</a></form>\n<div class=\"tabs\">";
frame = frame.push();
var t_14 = (lineno = 8, colno = 38, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "items"), "items", context, [runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "C")),"TABS")]));
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_12;
if(runtime.isArray(t_14)) {
var t_13 = t_14.length;
for(t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12][0];
frame.set("[object Object]", t_14[t_12][0]);
var t_16 = t_14[t_12][1];
frame.set("[object Object]", t_14[t_12][1]);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<a href=\"";
output += runtime.suppressValue((lineno = 8, colno = 69, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_with"), "url_with", context, [{"tab": t_15,"page": ""}])), env.opts.autoescape);
output += "\" class=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "tab") == t_15?"on":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_16, env.opts.autoescape);
output += " ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "counts")),t_15), env.opts.autoescape);
output += "</a>";
;
}
} else {
t_12 = -1;
var t_13 = runtime.keys(t_14).length;
for(var t_17 in t_14) {
t_12++;
var t_18 = t_14[t_17];
frame.set("k", t_17);
frame.set("t", t_18);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<a href=\"";
output += runtime.suppressValue((lineno = 8, colno = 69, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "url_with"), "url_with", context, [{"tab": t_17,"page": ""}])), env.opts.autoescape);
output += "\" class=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "tab") == t_17?"on":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_18, env.opts.autoescape);
output += " ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "counts")),t_17), env.opts.autoescape);
output += "</a>";
;
}
}
}
frame = frame.pop();
output += "</div>\n<div class=\"tw\"><table><thead><tr><th>접수번호</th><th>감정서번호</th><th>접수일</th><th>의뢰인</th><th>유형 / 대상</th><th>소재지</th><th>고객담당</th><th>평가담당</th><th>마감일</th><th>상태</th></tr></thead><tbody>\n";
frame = frame.push();
var t_21 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_21) {t_21 = runtime.fromIterator(t_21);
var t_20 = t_21.length;
for(var t_19=0; t_19 < t_21.length; t_19++) {
var t_22 = t_21[t_19];
frame.set("c", t_22);
frame.set("loop.index", t_19 + 1);
frame.set("loop.index0", t_19);
frame.set("loop.revindex", t_20 - t_19);
frame.set("loop.revindex0", t_20 - t_19 - 1);
frame.set("loop.first", t_19 === 0);
frame.set("loop.last", t_19 === t_20 - 1);
frame.set("loop.length", t_20);
output += "<tr><td class=\"nw\"><a href=\"/work/cases/";
output += runtime.suppressValue(runtime.memberLookup((t_22),"id"), env.opts.autoescape);
output += "\"><b>";
output += runtime.suppressValue(runtime.memberLookup((t_22),"receipt_no"), env.opts.autoescape);
output += "</b></a></td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_22),"report_no") || "-", env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_22),"received_date"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_22),"client_name"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_22),"appraisal_type"), env.opts.autoescape);
output += " / ";
output += runtime.suppressValue(runtime.memberLookup((t_22),"target_type"), env.opts.autoescape);
output += "</td><td class=\"addr\">";
output += runtime.suppressValue(runtime.memberLookup((t_22),"address") || "-", env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_22),"manager"), env.opts.autoescape);
output += "</td><td class=\"nw\">";
output += runtime.suppressValue(runtime.memberLookup((t_22),"appraiser") || "미배정", env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue((lineno = 10, colno = 400, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"due"), "cell[\"due\"]", context, [t_22])), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue((lineno = 10, colno = 429, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"status"), "cell[\"status\"]", context, [t_22])), env.opts.autoescape);
output += "</td></tr>\n";
;
}
}
if (!t_20) {
output += "<tr><td colspan=\"10\" class=\"empty\">조건에 맞는 업무가 없습니다.</td></tr>";
}
frame = frame.pop();
output += "</tbody></table></div>\n";
output += runtime.suppressValue((lineno = 12, colno = 13, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "cell")),"pager"), "cell[\"pager\"]", context, [runtime.contextOrFrameLookup(context, frame, "page"),runtime.contextOrFrameLookup(context, frame, "pages"),runtime.contextOrFrameLookup(context, frame, "url_with")])), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_body: b_body,
root: root
};

})();
})();
