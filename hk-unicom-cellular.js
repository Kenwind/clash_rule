// 联通香港蜂窝。iOS 不提供 MCC/MNC，改看系统 DNS 是否落在 103.1.67.0/24，
// 并且当前出口是蜂窝接口。网关地址可能变，不作为条件。
var dns = ($network.dns || []);
var iface = ($network.v4 && $network.v4.primaryInterface) || "";
var cellular = iface.indexOf("pdp_ip") === 0;
var hk = false;
var i;
for (i = 0; i < dns.length; i++) {
  if (typeof dns[i] === "string" && dns[i].indexOf("103.1.67.") === 0) {
    hk = true;
  }
}
$done({matched: cellular && hk});
