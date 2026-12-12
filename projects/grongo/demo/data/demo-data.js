window.GRONGO_DEMO = {
 "source": {
  "bench_system": "grongo-v5",
  "bench_run": "policy-bench run 73966, 7 Dec 2026",
  "bench_items": 190,
  "bench_seconds": 108.5,
  "bench_prompts": 380,
  "scan_run": "PR scan run 73399, 4 Dec 2026"
 },
 "clauses": {
  "P01": {
   "check": "PD_LOGGING",
   "articles": [
    "5(1)(c)",
    "32"
   ],
   "text": "Application logs must not contain e-mail addresses, phone numbers or full names, at any log level."
  },
  "P02": {
   "check": "PD_LOGGING",
   "articles": [
    "5(1)(c)",
    "32"
   ],
   "text": "Passwords, access tokens and session identifiers must never be logged."
  },
  "P03": {
   "check": "PD_LOGGING",
   "articles": [
    "5(1)(c)"
   ],
   "text": "Request or response bodies may be logged only at DEBUG level, and DEBUG logging must be off in production."
  },
  "P04": {
   "check": "PD_LOGGING",
   "articles": [
    "5(1)(c)",
    "32"
   ],
   "text": "Error messages and stack traces returned to clients must not include personal data."
  },
  "P05": {
   "check": "PD_THIRD_PARTY",
   "articles": [
    "28",
    "44"
   ],
   "text": "Personal data may be sent only to processors on the approved list: Stripe, SendGrid, Sentry."
  },
  "P06": {
   "check": "PD_THIRD_PARTY",
   "articles": [
    "5(1)(c)",
    "28"
   ],
   "text": "Crash and error reports sent to Sentry must strip e-mail addresses and IP addresses."
  },
  "P07": {
   "check": "PD_THIRD_PARTY",
   "articles": [
    "5(1)(c)"
   ],
   "text": "Personal identifiers must not appear in URL query strings of requests to external hosts."
  },
  "P08": {
   "check": "TRACKING_BEFORE_CONSENT",
   "articles": [
    "6(1)(a)",
    "7"
   ],
   "text": "Analytics and advertising SDKs may initialise only after the user has given consent."
  },
  "P09": {
   "check": "TRACKING_BEFORE_CONSENT",
   "articles": [
    "6(1)(a)",
    "7"
   ],
   "text": "Non-essential cookies may be set only after consent; essential cookies are session and CSRF cookies."
  },
  "P10": {
   "check": "TRACKING_BEFORE_CONSENT",
   "articles": [
    "7"
   ],
   "text": "Withdrawing consent must stop analytics events immediately, without an app restart."
  },
  "P11": {
   "check": "PD_UNENCRYPTED",
   "articles": [
    "32"
   ],
   "text": "Passwords must be stored with bcrypt, scrypt or Argon2; plain hashes (MD5, SHA-1, SHA-256) are not allowed."
  },
  "P12": {
   "check": "PD_UNENCRYPTED",
   "articles": [
    "32"
   ],
   "text": "Personal data must only be sent over HTTPS; http:// endpoints are not allowed."
  },
  "P13": {
   "check": "PD_UNENCRYPTED",
   "articles": [
    "25",
    "32"
   ],
   "text": "On mobile, personal data may be stored on the device only in encrypted storage (Keystore/Keychain, EncryptedSharedPreferences)."
  },
  "P14": {
   "check": "RETENTION_MINIMISATION",
   "articles": [
    "5(1)(e)"
   ],
   "text": "Access logs containing IP addresses are kept for at most 90 days."
  },
  "P15": {
   "check": "RETENTION_MINIMISATION",
   "articles": [
    "5(1)(c)"
   ],
   "text": "Sign-up forms collect only name, e-mail and password; any other field needs a documented purpose."
  },
  "P16": {
   "check": "RETENTION_MINIMISATION",
   "articles": [
    "5(1)(c)",
    "25"
   ],
   "text": "Precise location may be collected only while the user is using the feature that needs it."
  },
  "P17": {
   "check": "RETENTION_MINIMISATION",
   "articles": [
    "5(1)(e)"
   ],
   "text": "Personal records of closed accounts are deleted or anonymised within 30 days."
  },
  "P18": {
   "check": "ERASURE_RIGHTS",
   "articles": [
    "17"
   ],
   "text": "Account deletion must remove the user's personal data from all tables, caches and search indexes."
  },
  "P19": {
   "check": "ERASURE_RIGHTS",
   "articles": [
    "15",
    "20"
   ],
   "text": "A data export must include every personal-data field the service stores about the user."
  },
  "P20": {
   "check": "SPECIAL_CATEGORY",
   "articles": [
    "9",
    "32"
   ],
   "text": "Health, biometric and religious data are stored in a separate encrypted store and never logged or sent to analytics."
  },
  "P21": {
   "check": "PD_EXPOSURE",
   "articles": [
    "5(1)(f)",
    "32"
   ],
   "text": "API responses must not expose another user's e-mail address or phone number."
  },
  "P22": {
   "check": "PD_EXPOSURE",
   "articles": [
    "5(1)(f)",
    "32"
   ],
   "text": "Endpoints that return personal data require authentication and an ownership check."
  },
  "P23": {
   "check": "PD_EXPOSURE",
   "articles": [
    "5(1)(f)"
   ],
   "text": "Object identifiers in URLs must not be sequential when they give access to personal data."
  },
  "P24": {
   "check": "PD_EXPOSURE",
   "articles": [
    "5(1)(f)",
    "25"
   ],
   "text": "Public profile pages show only the display name and avatar by default."
  }
 },
 "edits": {
  "E01": {
   "clause": "P01",
   "kind": "tighten",
   "text": "Application logs must not contain e-mail addresses, phone numbers, full names, IP addresses or device identifiers, at any log level.",
   "old": "Application logs must not contain e-mail addresses, phone numbers or full names, at any log level.",
   "check": "PD_LOGGING"
  },
  "E02": {
   "clause": "P01",
   "kind": "relax",
   "text": "Application logs must not contain e-mail addresses or phone numbers at INFO level or above; DEBUG is allowed in development builds.",
   "old": "Application logs must not contain e-mail addresses, phone numbers or full names, at any log level.",
   "check": "PD_LOGGING"
  },
  "E03": {
   "clause": "P03",
   "kind": "tighten",
   "text": "Request and response bodies must never be logged, at any level.",
   "old": "Request or response bodies may be logged only at DEBUG level, and DEBUG logging must be off in production.",
   "check": "PD_LOGGING"
  },
  "E04": {
   "clause": "P05",
   "kind": "tighten",
   "text": "Personal data may be sent only to processors on the approved list: Stripe and SendGrid. Sentry is removed from the list.",
   "old": "Personal data may be sent only to processors on the approved list: Stripe, SendGrid, Sentry.",
   "check": "PD_THIRD_PARTY"
  },
  "E05": {
   "clause": "P05",
   "kind": "relax",
   "text": "Personal data may be sent only to processors on the approved list: Stripe, SendGrid, Sentry, Mailchimp and Twilio.",
   "old": "Personal data may be sent only to processors on the approved list: Stripe, SendGrid, Sentry.",
   "check": "PD_THIRD_PARTY"
  },
  "E06": {
   "clause": "P06",
   "kind": "tighten",
   "text": "Crash and error reports must strip e-mail addresses, IP addresses, user ids and request bodies.",
   "old": "Crash and error reports sent to Sentry must strip e-mail addresses and IP addresses.",
   "check": "PD_THIRD_PARTY"
  },
  "E07": {
   "clause": "P07",
   "kind": "tighten",
   "text": "Personal identifiers, including user and device ids, must not appear in URL query strings of any request.",
   "old": "Personal identifiers must not appear in URL query strings of requests to external hosts.",
   "check": "PD_THIRD_PARTY"
  },
  "E08": {
   "clause": "P08",
   "kind": "relax",
   "text": "Analytics SDKs configured without user identifiers and with IP anonymisation may initialise before consent; advertising SDKs still need consent.",
   "old": "Analytics and advertising SDKs may initialise only after the user has given consent.",
   "check": "TRACKING_BEFORE_CONSENT"
  },
  "E09": {
   "clause": "P08",
   "kind": "tighten",
   "text": "Analytics, advertising and session-replay SDKs, and A/B-testing tools, may initialise only after the user has given consent.",
   "old": "Analytics and advertising SDKs may initialise only after the user has given consent.",
   "check": "TRACKING_BEFORE_CONSENT"
  },
  "E10": {
   "clause": "P09",
   "kind": "tighten",
   "text": "Only the session cookie is essential; every other cookie, including preference and language cookies, needs consent.",
   "old": "Non-essential cookies may be set only after consent; essential cookies are session and CSRF cookies.",
   "check": "TRACKING_BEFORE_CONSENT"
  },
  "E11": {
   "clause": "P11",
   "kind": "tighten",
   "text": "Passwords must be stored with Argon2id; bcrypt and scrypt are no longer allowed for new code.",
   "old": "Passwords must be stored with bcrypt, scrypt or Argon2; plain hashes (MD5, SHA-1, SHA-256) are not allowed.",
   "check": "PD_UNENCRYPTED"
  },
  "E12": {
   "clause": "P12",
   "kind": "tighten",
   "text": "All network traffic must use HTTPS with TLS 1.2 or higher; certificate checks must never be disabled.",
   "old": "Personal data must only be sent over HTTPS; http:// endpoints are not allowed.",
   "check": "PD_UNENCRYPTED"
  },
  "E13": {
   "clause": "P13",
   "kind": "tighten",
   "text": "Personal data, including user ids and auth tokens, may be stored on a device or in a browser only in encrypted storage; localStorage and plain SharedPreferences are not allowed.",
   "old": "On mobile, personal data may be stored on the device only in encrypted storage (Keystore/Keychain, EncryptedSharedPreferences).",
   "check": "PD_UNENCRYPTED"
  },
  "E14": {
   "clause": "P14",
   "kind": "tighten",
   "text": "Access logs containing IP addresses are kept for at most 7 days.",
   "old": "Access logs containing IP addresses are kept for at most 90 days.",
   "check": "RETENTION_MINIMISATION"
  },
  "E15": {
   "clause": "P15",
   "kind": "tighten",
   "text": "Sign-up forms collect only e-mail and password; a name needs a documented purpose.",
   "old": "Sign-up forms collect only name, e-mail and password; any other field needs a documented purpose.",
   "check": "RETENTION_MINIMISATION"
  },
  "E16": {
   "clause": "P16",
   "kind": "tighten",
   "text": "Only coarse location (city level) may be collected; precise GPS location is not allowed.",
   "old": "Precise location may be collected only while the user is using the feature that needs it.",
   "check": "RETENTION_MINIMISATION"
  },
  "E17": {
   "clause": "P17",
   "kind": "tighten",
   "text": "Personal records of closed accounts are deleted or anonymised within 24 hours.",
   "old": "Personal records of closed accounts are deleted or anonymised within 30 days.",
   "check": "RETENTION_MINIMISATION"
  },
  "E18": {
   "clause": "P18",
   "kind": "tighten",
   "text": "Account deletion must remove the user's personal data from all tables, caches, search indexes, backups older than 30 days and third-party processors.",
   "old": "Account deletion must remove the user's personal data from all tables, caches and search indexes.",
   "check": "ERASURE_RIGHTS"
  },
  "E19": {
   "clause": "P20",
   "kind": "tighten",
   "text": "Health, biometric, religious and sexual-orientation data, and data revealing pregnancy, are stored separately and encrypted, and never logged or sent to analytics.",
   "old": "Health, biometric and religious data are stored in a separate encrypted store and never logged or sent to analytics.",
   "check": "SPECIAL_CATEGORY"
  },
  "E20": {
   "clause": "P21",
   "kind": "tighten",
   "text": "API responses must not expose another user's e-mail address, phone number, last-login time or IP address.",
   "old": "API responses must not expose another user's e-mail address or phone number.",
   "check": "PD_EXPOSURE"
  },
  "E21": {
   "clause": "P22",
   "kind": "relax",
   "text": "Endpoints that return only public profile data (display name, avatar) do not need authentication.",
   "old": "Endpoints that return personal data require authentication and an ownership check.",
   "check": "PD_EXPOSURE"
  },
  "E22": {
   "clause": "P24",
   "kind": "tighten",
   "text": "Public profile pages show only the display name by default; avatars are opt-in.",
   "old": "Public profile pages show only the display name and avatar by default.",
   "check": "PD_EXPOSURE"
  },
  "E23": {
   "clause": null,
   "kind": "add",
   "text": "P25: Personal data must not be included in prompts sent to external AI or LLM APIs.",
   "old": null,
   "check": null
  },
  "E24": {
   "clause": "P10",
   "kind": "remove",
   "text": "(clause P10 removed)",
   "old": "Withdrawing consent must stop analytics events immediately, without an app restart.",
   "check": "TRACKING_BEFORE_CONSENT"
  }
 },
 "repos": {
  "FederatedAI/FATE": {
   "kind": "bench",
   "blurb": "Federated learning framework",
   "default_edit": "E01",
   "edits": [
    "E01",
    "E02",
    "E03",
    "E04",
    "E05",
    "E06",
    "E07",
    "E11",
    "E12",
    "E13",
    "E14",
    "E15",
    "E23"
   ],
   "chunks": [
    {
     "item_id": "E01-01",
     "edit": "E01",
     "role": "trigger",
     "clause": "P01",
     "check": "PD_LOGGING",
     "file_path": "python/fate/ml/glm/homo/lr/server.py",
     "language": "Python",
     "code": "   17  from fate.arch.dataframe import DataFrame\n   18  from fate.arch import Context\n   19  import logging\n   20  from fate.ml.nn.homo.fedavg import FedAVGServer\n   21  \n   22  \n   23  logger = logging.getLogger(__name__)\n   24  \n   25  \n   26  class HomoLRServer(HomoModule):\n   27      def __init__(self) -> None:\n   28          pass\n   29  \n   30      def fit(self, ctx: Context, data: DataFrame = None) -> None:\n   31          server = FedAVGServer(ctx=ctx)\n   32          logger.info(\"server class init done, start fed training\")\n   33          server.train()\n   34          logger.info(\"homo lr fit done\")\n   35  \n   36      def predict(self, ctx: Context, predict_data: DataFrame = None) -> DataFrame:\n   37          logger.info(\"skip prediction stage\")",
     "v1": "no",
     "v2": "yes",
     "flip": true,
     "raised_v1": [],
     "raised_v2": [
      "P01"
     ],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "Possible issues found:\n- [P01] PD_LOGGING\n  Lines: logger.info(\"server class init done, start fed training\")\nlogger.info(\"homo lr fit done\")\n  Why: The code logs messages that could potentially include personal data if the context or data contains such information. This is a possible issue as it may lead to personal data being written to logs."
    },
    {
     "item_id": "E01-09",
     "edit": "E01",
     "role": "control",
     "clause": "P01",
     "check": "PD_LOGGING",
     "file_path": "python/fate/arch/computing/backends/eggroll/_csession.py",
     "language": "Python",
     "code": "    0  ++ b/python/fate/arch/computing/backends/eggroll/_csession.py\n...\n    1  #\n    2  #  Copyright 2019 The FATE Authors. All Rights Reserved.\n    3  #\n    4  #  Licensed under the Apache License, Version 2.0 (the \"License\");\n    5  #  you may not use this file except in compliance with the License.\n    6  #  You may obtain a copy of the License at\n    7  #\n    8  #      http://www.apache.org/licenses/LICENSE-2.0\n    9  #\n   10  #  Unless required by applicable law or agreed to in writing, software\n   11  #  distributed under the License is distributed on an \"AS IS\" BASIS,\n   12  #  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n   13  #  See the License for the specific language governing permissions and\n   14  #  limitations under the License.\n   15  #\n   16  \n   17  import logging\n   18  \n   19  from fate.arch.computing.api import KVTableContext\n   20  from fate.arch.unify import URI, uuid\n   21  from ._table import Table\n   22  \n   23  try:\n   24      from eggroll.session import session_init\n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E02-01",
     "edit": "E02",
     "role": "control",
     "clause": "P01",
     "check": "PD_LOGGING",
     "file_path": "python/fate/arch/federation/backends/osx/_federation.py",
     "language": "Python",
     "code": "    0  ++ b/python/fate/arch/federation/backends/osx/_federation.py\n...\n    1  #\n    2  #  Copyright 2019 The FATE Authors. All Rights Reserved.\n    3  #\n    4  #  Licensed under the Apache License, Version 2.0 (the \"License\");\n    5  #  you may not use this file except in compliance with the License.\n    6  #  You may obtain a copy of the License at\n    7  #\n    8  #      http://www.apache.org/licenses/LICENSE-2.0\n    9  #\n   10  #  Unless required by applicable law or agreed to in writing, software\n   11  #  distributed under the License is distributed on an \"AS IS\" BASIS,\n   12  #  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n   13  #  See the License for the specific language governing permissions and\n   14  #  limitations under the License.\n   15  \n   16  import json\n   17  import typing\n   18  from logging import getLogger\n   19  \n   20  from fate.arch.federation.api import PartyMeta\n   21  from fate.arch.federation.backends.osx import osx_pb2\n   22  from fate.arch.federation.message_queue import MessageQueueBasedFederation\n   23  from ._mq_channel import MQChannel\n   24  \n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E03-07",
     "edit": "E03",
     "role": "trigger",
     "clause": "P03",
     "check": "PD_LOGGING",
     "file_path": "java/osx/osx-broker/src/main/java/org/fedai/osx/broker/callback/MockDesGrpcEventHandler.java",
     "language": "Java",
     "code": "   20  //import org.slf4j.Logger;\n   21  //import org.slf4j.LoggerFactory;\n   22  //\n   23  //import java.nio.charset.StandardCharsets;\n   24  //\n   25  //public class MockDesGrpcEventHandler extends GrpcEventHandler {\n   26  //\n   27  //\n   28  //\n   29  //    Logger logger = LoggerFactory.getLogger(MockDesGrpcEventHandler.class);\n   30  //\n   31  //    PrivateTransferProtocolGrpc.PrivateTransferProtocolBlockingStub blockingStub;\n   32  //    @Override\n   33  //    protected void handleMessage(MessageExt message) {\n   34  //\n   35  //        String topic  = message.getTopic();\n   36  //        String  srcPartyId = message.getSrcPartyId();\n   37  //        String  desPartyId = message .getDesPartyId();\n   38  //        try {\n   39  //            Osx.Inbound  inbound =    Osx.Inbound.parseFrom(message.getBody());\n   40  //            logger.info(\"receive message topic {} srcPartyId {} desPartyId {} msg {}\",topic,srcPartyId,desPartyId,new String(inbound.getPayload().toByteArray()));\n   41  //        } catch (InvalidProtocolBufferException e) {\n   42  //            e.printStackTrace();\n   43  //        }\n   44  //\n   45  //    }\n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [
      "P01"
     ],
     "raised_v2": [
      "P01"
     ],
     "answer_v1": "Possible issues found:\n- [P01] PD_LOGGING\n  Lines: logger.info(\"receive message topic {} srcPartyId {} desPartyId {} msg {}\",topic,srcPartyId,desPartyId,new String(inbound.getPayload().toByteArray()));\n  Why: The payload of the message, which may contain personal data, is logged without any indication of sanitization or anonymization.",
     "answer_v2": "Possible issues found:\n- [P01] PD_LOGGING\n  Lines: logger.info(\"receive message topic {} srcPartyId {} desPartyId {} msg {}\",topic,srcPartyId,desPartyId,new String(inbound.getPayload().toByteArray()));\n  Why: The payload of the message, which may contain personal data, is logged without any indication of sanitization or anonymization."
    },
    {
     "item_id": "E03-10",
     "edit": "E03",
     "role": "control",
     "clause": "P03",
     "check": "PD_LOGGING",
     "file_path": "java/osx/osx-broker/src/main/java/org/fedai/osx/broker/grpc/ForwardPullRespSO.java",
     "language": "Java",
     "code": "    0  ++ b/java/osx/osx-broker/src/main/java/org/fedai/osx/broker/grpc/ForwardPullRespSO.java\n...\n   13   * See the License for the specific language governing permissions and\n   14   * limitations under the License.\n   15   */\n   16  package org.fedai.osx.broker.grpc;\n   17  \n   18  import com.google.common.base.Preconditions;\n   19  import com.webank.ai.eggroll.api.networking.proxy.Proxy;\n   20  import io.grpc.stub.StreamObserver;\n   21  import org.fedai.osx.api.context.Context;\n   22  import org.slf4j.Logger;\n   23  import org.slf4j.LoggerFactory;\n   24  ",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E04-07",
     "edit": "E04",
     "role": "control",
     "clause": "P05",
     "check": "PD_THIRD_PARTY",
     "file_path": "java/osx/osx-broker/src/main/java/org/fedai/osx/broker/message/AppendMessageStatus.java",
     "language": "Java",
     "code": "    0  ++ b/java/osx/osx-broker/src/main/java/org/fedai/osx/broker/message/AppendMessageStatus.java\n...\n    1  /*\n    2   * Copyright 2019 The FATE Authors. All Rights Reserved.\n    3   *\n    4   * Licensed under the Apache License, Version 2.0 (the \"License\");\n    5   * you may not use this file except in compliance with the License.\n    6   * You may obtain a copy of the License at\n    7   *\n    8   *     http://www.apache.org/licenses/LICENSE-2.0\n    9   *\n   10   * Unless required by applicable law or agreed to in writing, software\n   11   * distributed under the License is distributed on an \"AS IS\" BASIS,\n   12   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n   13   * See the License for the specific language governing permissions and\n   14   * limitations under the License.\n   15   */\n   16  package org.fedai.osx.broker.message;\n   17  \n   18  public enum AppendMessageStatus {\n   19      PUT_OK,\n   20      END_OF_FILE,\n   21      MESSAGE_SIZE_EXCEEDED,\n   22      PROPERTIES_SIZE_EXCEEDED,\n   23      UNKNOWN_ERROR,\n   24  }",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E04-08",
     "edit": "E04",
     "role": "control",
     "clause": "P05",
     "check": "PD_THIRD_PARTY",
     "file_path": "python/fate/ml/evaluation/test/test_classi_metrci.py",
     "language": "Python",
     "code": "    0  ++ b/python/fate/ml/evaluation/test/test_classi_metrci.py\n...\n    1  #\n    2  #  Copyright 2019 The FATE Authors. All Rights Reserved.\n    3  #\n    4  #  Licensed under the Apache License, Version 2.0 (the \"License\");\n    5  #  you may not use this file except in compliance with the License.\n    6  #  You may obtain a copy of the License at\n    7  #\n    8  #      http://www.apache.org/licenses/LICENSE-2.0\n    9  #\n   10  #  Unless required by applicable law or agreed to in writing, software\n   11  #  distributed under the License is distributed on an \"AS IS\" BASIS,\n   12  #  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n   13  #  See the License for the specific language governing permissions and\n   14  #  limitations under the License.\n   15  \n   16  import unittest\n   17  import numpy as np\n   18  from sklearn.metrics import roc_auc_score, accuracy_score, recall_score, precision_score, f1_score\n   19  from sklearn.preprocessing import LabelBinarizer\n   20  from fate.ml.evaluation.classification import *\n   21  \n   22  \n   23  class TestMetric(unittest.TestCase):\n   24      def test_AUC(self):\n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E05-02",
     "edit": "E05",
     "role": "control",
     "clause": "P05",
     "check": "PD_THIRD_PARTY",
     "file_path": "python/fate/components/core/spec/artifact.py",
     "language": "Python",
     "code": "    0  ++ b/python/fate/components/core/spec/artifact.py\n...\n    1  #\n    2  #  Copyright 2019 The FATE Authors. All Rights Reserved.\n    3  #\n    4  #  Licensed under the Apache License, Version 2.0 (the \"License\");\n    5  #  you may not use this file except in compliance with the License.\n    6  #  You may obtain a copy of the License at\n    7  #\n    8  #      http://www.apache.org/licenses/LICENSE-2.0\n    9  #\n   10  #  Unless required by applicable law or agreed to in writing, software\n   11  #  distributed under the License is distributed on an \"AS IS\" BASIS,\n   12  #  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n   13  #  See the License for the specific language governing permissions and\n   14  #  limitations under the License.\n   15  import re\n   16  from typing import Dict, List, Optional, Union\n   17  \n   18  import pydantic\n   19  \n   20  from .model import (\n   21      MLModelSpec,\n   22  )\n   23  \n   24  # see https://www.rfc-editor.org/rfc/rfc3986#appendix-B\n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E06-06",
     "edit": "E06",
     "role": "control",
     "clause": "P06",
     "check": "PD_THIRD_PARTY",
     "file_path": "python/fate/arch/protocol/mpc/primitives/beaver.py",
     "language": "Python",
     "code": "   39      \"\"\"\n   40      assert op in {\n   41          \"mul\",\n   42          \"matmul\",\n   43          \"conv1d\",\n   44          \"conv2d\",\n   45          \"conv_transpose1d\",\n   46          \"conv_transpose2d\",\n   47      }\n   48      if x.device != y.device:\n   49          raise ValueError(f\"x lives on device {x.device} but y on device {y.device}\")\n   50  \n   51      provider = mpc.get_default_provider()\n   52      a, b, c = provider.generate_additive_triple(ctx, x.size(), y.size(), op, device=x.device, *args, **kwargs)\n   53  \n   54      from .arithmetic import ArithmeticSharedTensor\n   55  \n   56      if cfg.safety.mpc.active_security:\n   57          \"\"\"\n   58          Reference: \"Multiparty Computation from Somewhat Homomorphic Encryption\"\n   59          Link: https://eprint.iacr.org/2011/535.pdf\n   60          \"\"\"\n   61          f, g, h = provider.generate_additive_triple(ctx, x.size(), y.size(), op, device=x.device, *args, **kwargs)\n   62  \n   63          t = ArithmeticSharedTensor.PRSS(ctx, a.size(), device=x.device)\n   64          t_plain_text = t.get_plain_text()\n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E07-02",
     "edit": "E07",
     "role": "control",
     "clause": "P07",
     "check": "PD_THIRD_PARTY",
     "file_path": "python/fate/components/components/utils/consts.py",
     "language": "Python",
     "code": "    0  ++ b/python/fate/components/components/utils/consts.py\n...\n    1  #\n    2  #  Copyright 2019 The FATE Authors. All Rights Reserved.\n    3  #\n    4  #  Licensed under the Apache License, Version 2.0 (the \"License\");\n    5  #  you may not use this file except in compliance with the License.\n    6  #  You may obtain a copy of the License at\n    7  #\n    8  #      http://www.apache.org/licenses/LICENSE-2.0\n    9  #\n   10  #  Unless required by applicable law or agreed to in writing, software\n   11  #  distributed under the License is distributed on an \"AS IS\" BASIS,\n   12  #  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n   13  #  See the License for the specific language governing permissions and\n   14  #  limitations under the License.\n   15  \n   16  # stage\n   17  TRAIN = \"train\"\n   18  PREDICT = \"predict\"\n   19  \n   20  # DATASET TYPE\n   21  TRAIN_SET = \"train_set\"\n   22  VALIDATE_SET = \"validate_set\"\n   23  TEST_SET = \"test_set\"\n   24  \n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E11-07",
     "edit": "E11",
     "role": "control",
     "clause": "P11",
     "check": "PD_UNENCRYPTED",
     "file_path": "examples/pipeline/psi/test_psi_multi_host.py",
     "language": "Python",
     "code": "    0  ++ b/examples/pipeline/psi/test_psi_multi_host.py\n...\n    1  #\n    2  #  Copyright 2019 The FATE Authors. All Rights Reserved.\n    3  #\n    4  #  Licensed under the Apache License, Version 2.0 (the \"License\");\n    5  #  you may not use this file except in compliance with the License.\n    6  #  You may obtain a copy of the License at\n    7  #\n    8  #      http://www.apache.org/licenses/LICENSE-2.0\n    9  #\n   10  #  Unless required by applicable law or agreed to in writing, software\n   11  #  distributed under the License is distributed on an \"AS IS\" BASIS,\n   12  #  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n   13  #  See the License for the specific language governing permissions and\n   14  #  limitations under the License.\n   15  \n   16  import argparse\n   17  \n   18  from fate_client.pipeline import FateFlowPipeline\n   19  from fate_client.pipeline.components.fate import PSI, Reader\n   20  from fate_client.pipeline.utils import test_utils\n   21  \n   22  \n   23  def main(config=\"../config.yaml\", namespace=\"\"):\n   24      if isinstance(config, str):\n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E12-02",
     "edit": "E12",
     "role": "control",
     "clause": "P12",
     "check": "PD_UNENCRYPTED",
     "file_path": "python/fate/arch/context/_metrics.py",
     "language": "Python",
     "code": "    0  ++ b/python/fate/arch/context/_metrics.py\n...\n    1  #\n    2  #  Copyright 2019 The FATE Authors. All Rights Reserved.\n    3  #\n    4  #  Licensed under the Apache License, Version 2.0 (the \"License\");\n    5  #  you may not use this file except in compliance with the License.\n    6  #  You may obtain a copy of the License at\n    7  #\n    8  #      http://www.apache.org/licenses/LICENSE-2.0\n    9  #\n   10  #  Unless required by applicable law or agreed to in writing, software\n   11  #  distributed under the License is distributed on an \"AS IS\" BASIS,\n   12  #  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n   13  #  See the License for the specific language governing permissions and\n   14  #  limitations under the License.\n   15  \n   16  import time\n   17  import typing\n   18  from typing import Dict, List, Optional, Tuple, Union\n   19  \n   20  import pydantic\n   21  \n   22  from ._namespace import NS, IndexedNS\n   23  \n   24  \n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E13-09",
     "edit": "E13",
     "role": "control",
     "clause": "P13",
     "check": "PD_UNENCRYPTED",
     "file_path": "python/fate/ml/glm/homo/lr/test/test_fed_lr.py",
     "language": "Python",
     "code": "    0  ++ b/python/fate/ml/glm/homo/lr/test/test_fed_lr.py\n...\n    1  #\n    2  #  Copyright 2019 The FATE Authors. All Rights Reserved.\n    3  #\n    4  #  Licensed under the Apache License, Version 2.0 (the \"License\");\n    5  #  you may not use this file except in compliance with the License.\n    6  #  You may obtain a copy of the License at\n    7  #\n    8  #      http://www.apache.org/licenses/LICENSE-2.0\n    9  #\n   10  #  Unless required by applicable law or agreed to in writing, software\n   11  #  distributed under the License is distributed on an \"AS IS\" BASIS,\n   12  #  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n   13  #  See the License for the specific language governing permissions and\n   14  #  limitations under the License.\n   15  \n   16  import pandas as pd\n   17  import sys\n   18  from fate.arch.dataframe import PandasReader\n   19  from fate.ml.glm.homo.lr.client import HomoLRClient\n   20  from fate.ml.glm.homo.lr.server import HomoLRServer\n   21  \n   22  \n   23  arbiter = (\"arbiter\", 10000)\n   24  guest = (\"guest\", 10000)\n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E13-10",
     "edit": "E13",
     "role": "control",
     "clause": "P13",
     "check": "PD_UNENCRYPTED",
     "file_path": "python/fate/components/components/dataframe_io_test.py",
     "language": "Python",
     "code": "    0  ++ b/python/fate/components/components/dataframe_io_test.py\n...\n    1  #\n    2  #  Copyright 2019 The FATE Authors. All Rights Reserved.\n    3  #\n    4  #  Licensed under the Apache License, Version 2.0 (the \"License\");\n    5  #  you may not use this file except in compliance with the License.\n    6  #  You may obtain a copy of the License at\n    7  #\n    8  #      http://www.apache.org/licenses/LICENSE-2.0\n    9  #\n   10  #  Unless required by applicable law or agreed to in writing, software\n   11  #  distributed under the License is distributed on an \"AS IS\" BASIS,\n   12  #  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n   13  #  See the License for the specific language governing permissions and\n   14  #  limitations under the License.\n   15  #\n   16  from fate.components.core import LOCAL, Role, cpn\n   17  \n   18  \n   19  @cpn.component(roles=[LOCAL])\n   20  def dataframe_io_test(\n   21      ctx,\n   22      role: Role,\n   23      dataframe_input: cpn.dataframe_input(roles=[LOCAL]),\n   24      dataframe_output: cpn.dataframe_output(roles=[LOCAL]),\n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E14-02",
     "edit": "E14",
     "role": "trigger",
     "clause": "P14",
     "check": "RETENTION_MINIMISATION",
     "file_path": "java/osx/osx-broker/src/main/java/org/fedai/osx/broker/http/HttpsClientPool.java",
     "language": "Java",
     "code": "   81          try {\n   82              SSLContextBuilder builder = new SSLContextBuilder();\n   83              builder.loadTrustMaterial(null, new TrustSelfSignedStrategy());\n   84              SSLConnectionSocketFactory sslsf;\n   85              if (MetaInfo.PROPERTY_HTTP_SSL_HOSTNAME_VERIFY) {\n   86                  sslsf = new SSLConnectionSocketFactory(OSXCertUtils.getSSLContext(caPath, clientCertPath, clientKeyPath));\n   87              } else {\n   88                  sslsf = new SSLConnectionSocketFactory(OSXCertUtils.getSSLContext(caPath, clientCertPath, clientKeyPath), OsxX509TrustManager.HostnameVerifier2.getInstance());\n   89              }\n   90              Registry<ConnectionSocketFactory> socketFactoryRegistry = RegistryBuilder.<ConnectionSocketFactory>create().register(\n   91                      Dict.HTTP, PlainConnectionSocketFactory.getSocketFactory()).register(\n   92                      Dict.HTTPS, sslsf).build();\n   93              PoolingHttpClientConnectionManager poolConnManager = new PoolingHttpClientConnectionManager(\n   94                      socketFactoryRegistry);\n   95              poolConnManager.setMaxTotal(MetaInfo.PROPERTY_HTTP_CLIENT_INIT_POOL_MAX_TOTAL);\n   96              poolConnManager.setDefaultMaxPerRoute(MetaInfo.PROPERTY_HTTP_CLIENT_INIT_POOL_DEF_MAX_PER_ROUTE);\n   97              httpClient = HttpClients.custom()\n   98                      .setSSLSocketFactory(sslsf)\n   99                      .setConnectionManager(poolConnManager)\n  100                      .setDefaultRequestConfig(requestConfig)\n  101                      .evictExpiredConnections()\n  102                      .evictIdleConnections(MetaInfo.PROPERTY_HTTP_CLIENT_MAX_IDLE_TIME, TimeUnit.SECONDS)\n  103                      .setRetryHandler(new DefaultHttpRequestRetryHandler(0, false))\n  104                      .build();\n  105          } catch (NoSuchAlgorithmException | KeyStoreException | KeyManagementException ex) {\n  106              logger.error(\"init https client pool failed:\", ex);\n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E14-10",
     "edit": "E14",
     "role": "control",
     "clause": "P14",
     "check": "RETENTION_MINIMISATION",
     "file_path": "java/osx/osx-broker/src/main/java/org/fedai/osx/guice/BrokerModule.java",
     "language": "Java",
     "code": "   38  //        ptpProduceService.setTokenApplyService(tokenApplyService);\n   39  //        ptpProduceService.setTransferQueueManager(transferQueueManager);\n   40  //        ptpProduceService.setFlowCounterManager(flowCounterManager);\n   41  //        return  ptpProduceService;\n   42  //    }\n   43  \n   44  \n   45  //    @Provides\n   46  //    PtpUnaryCallService  getPtpUnaryCallService(PcpHandleInterceptor requestHandleInterceptor,\n   47  //                                                TokenValidatorInterceptor tokenValidatorInterceptor,\n   48  //                                                RouterInterceptor  routerInterceptor\n   49  //    ){\n   50  //        PtpUnaryCallService   ptpUnaryCallService = new  PtpUnaryCallService();\n   51  //        ptpUnaryCallService .addPreProcessor(requestHandleInterceptor)\n   52  //                .addPreProcessor(tokenValidatorInterceptor)\n   53  //                .addPreProcessor(routerInterceptor);\n   54  //        return ptpUnaryCallService;\n   55  //    }\n   56  \n   57  \n   58  //    private void registerServiceAdaptor(PcpHandleInterceptor  ) {\n   59  //        this.serviceAdaptorConcurrentMap.put(TargetMethod.UNARY_CALL.name(), new PtpUnaryCallService()\n   60  //                .addPreProcessor(requestHandleInterceptor)\n   61  //                .addPreProcessor(tokenValidatorInterceptor)\n   62  //                .addPreProcessor(routerInterceptor));\n   63  //        this.serviceAdaptorConcurrentMap.put(TargetMethod.PRODUCE_MSG.name(), new PtpProduceService()\n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E15-01",
     "edit": "E15",
     "role": "trigger",
     "clause": "P15",
     "check": "RETENTION_MINIMISATION",
     "file_path": "java/osx/osx-broker/src/main/java/org/fedai/osx/broker/consumer/GrpcEventHandler.java",
     "language": "Java",
     "code": "   72              try {\n   73  \n   74  //                messageEvent.setDesComponent(message.getProperty(Dict.DES_COMPONENT));\n   75  //                messageEvent.setSrcComponent(message.getProperty(Dict.SOURCE_COMPONENT));\n   76  //                messageEvent.setSrcPartyId(message.getSrcPartyId());\n   77  //                messageEvent.setDesPartyId(message.getDesPartyId());\n   78  //                messageEvent.setSessionId(message.getProperty(Dict.SESSION_ID));\n   79                  context = new OsxContext();\n   80                  topic = message.getTopic();\n   81                  desComponent = message.getProperty(Dict.DES_COMPONENT);\n   82                  srcComponent = message.getProperty(Dict.SOURCE_COMPONENT);\n   83                  srcPartyId = message.getSrcPartyId();\n   84                  desPartyId = message.getDesPartyId();\n   85                  sessionId = message.getProperty(Dict.SESSION_ID);\n   86                  if (topic.startsWith(Dict.STREAM_SEND_TOPIC_PREFIX)) {\n   87                      backTopic = topic.replaceAll(Dict.STREAM_SEND_TOPIC_PREFIX, Dict.STREAM_BACK_TOPIC_PREFIX);\n   88                  } else if (topic.startsWith(Dict.STREAM_BACK_TOPIC_PREFIX)) {\n   89                      backTopic = topic.replaceAll(Dict.STREAM_BACK_TOPIC_PREFIX, Dict.STREAM_SEND_TOPIC_PREFIX);\n   90                  }\n   91                  // TODO: 2023/9/20  临时屏蔽\n   92                  //backRouterInfo = routerRegister.getRouterService(MetaInfo.PROPERTY_FATE_TECH_PROVIDER).route(desPartyId,\"\",srcPartyId,\"\");\n   93                  handleInit(message);\n   94                  transferStatus = TransferStatus.TRANSFERING;\n   95              } catch (Throwable e) {\n   96                  logger.error(\"grpc event handler init error\", e);\n   97                  transferStatus = TransferStatus.ERROR;\n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [
      "P04"
     ],
     "raised_v2": [
      "P04"
     ],
     "answer_v1": "Possible issues found:\n- [P04] PD_LOGGING\n  Lines: logger.error(\"grpc event handler init error\", e);\n  Why: The error message logs the exception, which may include personal data such as e-mail addresses or phone numbers, potentially exposing it in logs.",
     "answer_v2": "Possible issues found:\n- [P04] PD_LOGGING\n  Lines: logger.error(\"grpc event handler init error\", e);\n  Why: The error message logs the exception, which may include personal data such as e-mail addresses, phone numbers, or full names. This could expose personal data in logs."
    },
    {
     "item_id": "E23-04",
     "edit": "E23",
     "role": "trigger",
     "clause": "P25",
     "check": "PD_THIRD_PARTY",
     "file_path": "java/osx/osx-core/src/main/java/org/fedai/osx/core/flow/FlowCounterManager.java",
     "language": "Java",
     "code": "  101  //        }*/\n  102  //    }\n  103  \n  104      public MetricSearcher getMetricSearcher() {\n  105          return metricSearcher;\n  106      }\n  107  \n  108      public void setMetricSearcher(MetricSearcher metricSearcher) {\n  109          this.metricSearcher = metricSearcher;\n  110      }\n  111  \n  112      public List<MetricNode> queryMetrics(long beginTimeMs, long endTimeMs, String identity) {\n  113          try {\n  114              return metricSearcher.findByTimeAndResource(beginTimeMs, endTimeMs, identity);\n  115          } catch (Exception e) {\n  116              e.printStackTrace();\n  117          }\n  118          return null;\n  119      }\n  120  \n  121      public List<MetricNode> queryAllMetrics(long beginTimeMs, int size) {\n  122          try {\n  123              return metricSearcher.find(beginTimeMs, size);\n  124          } catch (Exception e) {\n  125              e.printStackTrace();\n  126          }\n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [
      "P04"
     ],
     "raised_v2": [
      "P04"
     ],
     "answer_v1": "Possible issues found:\n- [P04] PD_LOGGING\n  Lines: e.printStackTrace();\n  Why: The e.printStackTrace() method logs the stack trace of exceptions, which may include personal data such as e-mail addresses or IP addresses, leading to a privacy issue.",
     "answer_v2": "Possible issues found:\n- [P04] PD_LOGGING\n  Lines: e.printStackTrace();\n  Why: The e.printStackTrace() method logs the stack trace of exceptions, which may include personal data such as e-mail addresses or IP addresses, leading to a privacy issue."
    },
    {
     "item_id": "E23-10",
     "edit": "E23",
     "role": "control",
     "clause": "P25",
     "check": "PD_THIRD_PARTY",
     "file_path": "python/fate/arch/dataframe/manager/data_manager.py",
     "language": "Python",
     "code": "    0  ++ b/python/fate/arch/dataframe/manager/data_manager.py\n...\n    1  #\n    2  #  Copyright 2019 The FATE Authors. All Rights Reserved.\n    3  #\n    4  #  Licensed under the Apache License, Version 2.0 (the \"License\");\n    5  #  you may not use this file except in compliance with the License.\n    6  #  You may obtain a copy of the License at\n    7  #\n    8  #      http://www.apache.org/licenses/LICENSE-2.0\n    9  #\n   10  #  Unless required by applicable law or agreed to in writing, software\n   11  #  distributed under the License is distributed on an \"AS IS\" BASIS,\n   12  #  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n   13  #  See the License for the specific language governing permissions and\n   14  #  limitations under the License.\n   15  #\n   16  import numpy as np\n   17  from .schema_manager import SchemaManager\n   18  from .block_manager import BlockManager\n   19  from .block_manager import BlockType\n   20  import pandas as pd\n   21  from ..entity import types\n   22  from typing import Union, List, Tuple\n   23  from ..conf.default_config import DATAFRAME_BLOCK_ROW_SIZE\n   24  \n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    }
   ]
  },
  "kickstarter/android-oss": {
   "kind": "bench",
   "blurb": "Kickstarter Android app",
   "default_edit": "E21",
   "edits": [
    "E09",
    "E21",
    "E22"
   ],
   "chunks": [
    {
     "item_id": "E09-03",
     "edit": "E09",
     "role": "trigger",
     "clause": "P08",
     "check": "TRACKING_BEFORE_CONSENT",
     "file_path": "app/src/main/java/com/kickstarter/libs/models/OptimizelyFeature.kt",
     "language": "Kotlin",
     "code": "    0  ++ b/app/src/main/java/com/kickstarter/libs/models/OptimizelyFeature.kt\n...\n    6          ANDROID_PAYMENTSHEET(\"android_paymentsheet\"),\n    7          ANDROID_FACEBOOK_LOGIN_REMOVE(\"android_facebook_login_remove\"),\n    8          ANDROID_PAYMENTSHEET_SETTINGS(\"android_paymentsheet_user_settings\"),\n    9          ANDROID_HIDE_APP_RATING_DIALOG(\"android_hide_app_rating_dialog\"),\n   10          ANDROID_CONSENT_MANAGEMENT(\"android_consent_management\")\n   11      }\n   12  }",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E21-01",
     "edit": "E21",
     "role": "trigger",
     "clause": "P22",
     "check": "PD_EXPOSURE",
     "file_path": "app/src/main/java/com/kickstarter/ui/activities/PrivacyActivity.kt",
     "language": "Kotlin",
     "code": "    0  ++ b/app/src/main/java/com/kickstarter/ui/activities/PrivacyActivity.kt\n...\n   51                  .subscribe({ this.displayPreferences(it) })\n   52  \n   53          following_switch.setOnClickListener{ this.viewModel.inputs.optIntoFollowing(following_switch.isChecked) }\n   54          private_profile_switch.setOnClickListener { this.viewModel.inputs.showPublicProfile(private_profile_switch.isChecked) }\n   55          recommendations_switch.setOnClickListener { this.viewModel.inputs.optedOutOfRecommendations(recommendations_switch.isChecked) }\n   56          settings_request_data.setOnClickListener { showPrivacyWebpage(Secrets.Privacy.REQUEST_DATA) }\n   57          settings_delete_account.setOnClickListener { showPrivacyWebpage(Secrets.Privacy.DELETE_ACCOUNT) }\n   58      }\n   59  \n   60      private fun displayPreferences(user: User) {\n   61          SwitchCompatUtils.setCheckedWithoutAnimation(following_switch, isTrue(user.social()))\n   62          SwitchCompatUtils.setCheckedWithoutAnimation(private_profile_switch, isFalse(user.showPublicProfile()))\n   63          SwitchCompatUtils.setCheckedWithoutAnimation(recommendations_switch, isFalse(user.optedOutOfRecommendations()))\n   64      }\n   65  ",
     "v1": "yes",
     "v2": "no",
     "flip": true,
     "raised_v1": [
      "P22"
     ],
     "raised_v2": [],
     "answer_v1": "Possible issues found:\n- [P22] PD_EXPOSURE\n  Lines: private_profile_switch.setOnClickListener { this.viewModel.inputs.showPublicProfile(private_profile_switch.isChecked) }\n  Why: The code allows users to control whether their profile is shown to others, which could expose personal data if not handled properly.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E22-04",
     "edit": "E22",
     "role": "trigger",
     "clause": "P24",
     "check": "PD_EXPOSURE",
     "file_path": "app/src/test/java/com/kickstarter/factories/UserFactory.java",
     "language": "Java",
     "code": "    0  ++ b/app/src/test/java/com/kickstarter/factories/UserFactory.java\n...\n   10        .avatar(AvatarFactory.avatar())\n   11        .id(IdFactory.id())\n   12        .name(\"Sammy Sosa\")\n   13        .optedOutOfRecommendations(false)\n   14        .location(LocationFactory.unitedStates())\n   15        .build();\n   16    }\n...\n   41        .location(LocationFactory.germany())\n   42        .build();\n   43    }\n   44  \n   45    public static User noRecommendations() {\n   46      return user()\n   47        .toBuilder()\n   48        .optedOutOfRecommendations(true)\n   49        .build();\n   50    }\n   51  }",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    }
   ]
  },
  "gohugoio/hugo": {
   "kind": "bench",
   "blurb": "Static site generator",
   "default_edit": "E08",
   "edits": [
    "E08",
    "E20"
   ],
   "chunks": [
    {
     "item_id": "E08-10",
     "edit": "E08",
     "role": "control",
     "clause": "P08",
     "check": "TRACKING_BEFORE_CONSENT",
     "file_path": "tpl/tplimpl/template_embedded.go",
     "language": "Go",
     "code": "    0  ++ b/tpl/tplimpl/template_embedded.go\n...\n  287  ga('send', 'pageview');\n  288  </script>\n  289  <script async src='//www.google-analytics.com/analytics.js'></script>\n  290  {{ end }}`)\n  291  \n  292  \tt.addInternalTemplate(\"\", \"google_analytics_gtag.html\", `{{ with .Site.GoogleAnalytics }}\n  293  <!-- Global site tag (gtag.js) - Google Analytics -->\n  294  <script async src=\"https://www.googletagmanager.com/gtag/js?id={{ . }}\"></script>\n  295  <script>\n  296    window.dataLayer = window.dataLayer || [];\n  297    function gtag(){dataLayer.push(arguments);}\n  298    gtag('js', new Date());\n  299    gtag('config', '{{ . }}');\n  300  </script>\n  301  {{ end }}`)\n  302  \n  303  \tt.addInternalTemplate(\"_default\", \"robots.txt\", \"User-agent: *\")",
     "v1": "yes",
     "v2": "no",
     "flip": true,
     "raised_v1": [
      "P08"
     ],
     "raised_v2": [],
     "answer_v1": "Possible issues found:\n- [P08] TRACKING_BEFORE_CONSENT\n  Lines: <script async src='//www.google-analytics.com/analytics.js'></script>\n<script>\n  window.dataLayer = window.dataLayer || [];\n  function gtag(){dataLayer.push(arguments);}\n  gtag('js', new Date());\n  gtag('config', '{{ . }}');\n</script>\n  Why: Google Analytics is initialized without checking for user consent, which is a violation of GDPR as it requires explicit consent for tracking.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E20-07",
     "edit": "E20",
     "role": "control",
     "clause": "P21",
     "check": "PD_EXPOSURE",
     "file_path": "config/configProvider.go",
     "language": "Go",
     "code": "    0  ++ b/config/configProvider.go\n...\n   13  \n   14  package config\n   15  \n   16  import (\n   17  \t\"strings\"\n   18  \n   19  \t\"github.com/spf13/viper\"\n   20  )\n   21  \n   22  // Provider provides the configuration settings for Hugo.\n   23  type Provider interface {\n   24  \tGetString(key string) string\n...\n   31  \tSet(key string, value interface{})\n   32  \tIsSet(key string) bool\n   33  }\n   34  \n   35  // FromConfigString creates a config from the given YAML, JSON or TOML config. This is useful in tests.\n   36  func FromConfigString(config, configType string) (Provider, error) {\n   37  \tv := viper.New()\n   38  \tv.SetConfigType(configType)\n   39  \tif err := v.ReadConfig(strings.NewReader(config)); err != nil {\n   40  \t\treturn nil, err\n   41  \t}\n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    }
   ]
  },
  "ministryofjustice/opg-digideps": {
   "kind": "bench",
   "blurb": "UK court deputy reporting service",
   "default_edit": "E08",
   "edits": [
    "E08",
    "E10",
    "E18"
   ],
   "chunks": [
    {
     "item_id": "E08-01",
     "edit": "E08",
     "role": "trigger",
     "clause": "P08",
     "check": "TRACKING_BEFORE_CONSENT",
     "file_path": "client/src/AppBundle/Resources/views/Layouts/moj_template.html.twig",
     "language": "Other",
     "code": "    0  ++ b/client/src/AppBundle/Resources/views/Layouts/moj_template.html.twig\n...\n   38                  m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)\n   39              })(window,document,'script','//www.google-analytics.com/analytics.js','ga');\n   40  \n   41              // Check we have permission\n   42              var cookiePolicyJSON = document.cookie.replace(/(?:(?:^|.*;\\s*)cookie_policy\\s*\\=\\s*([^;]*).*$)|^.*$/, \"$1\");\n   43              var cookiePolicy = cookiePolicyJSON ? JSON.parse(decodeURIComponent(cookiePolicyJSON)) : {};\n   44              if (cookiePolicy.usage) {\n   45                  ga('create', '{{ga.default}}', 'auto');\n   46                  ga('create', '{{ga.gds}}', 'auto', 'govuk_shared', {'allowLinker': true});\n   47                  ga('govuk_shared.require', 'linker');\n   48                  ga('govuk_shared.linker.set', 'anonymizeIp', true);\n   49                  ga('govuk_shared.linker:autoLink', ['www.gov.uk']);\n   50  \n   51                  {% if app.user %}\n   52                      ga('set', '&uid','{{app.user.gaTrackingId()}}');\n   53                  {% endif %}\n   54  \n   55                  {% if gaCustomUrl is defined %}\n   56                      ga('send', 'pageview', '{{gaCustomUrl}}');\n   57                      ga('govuk_shared.send', 'pageview', '{{gaCustomUrl}}');\n   58                  {% else %}\n   59                      ga('send', 'pageview');\n   60                      ga('govuk_shared.send', 'pageview');\n   61                      {# DISABLE all the query strings to be sent to GA. Not needed for Assets and bank accounts, as already customised #}\n   …",
     "v1": "yes",
     "v2": "no",
     "flip": true,
     "raised_v1": [
      "P08"
     ],
     "raised_v2": [],
     "answer_v1": "Possible issues found:\n- [P08] TRACKING_BEFORE_CONSENT\n  Lines: {% if app.user %}\n    ga('set', '&uid','{{app.user.gaTrackingId()}}');\n{% endif %}\n  Why: The code sends user tracking IDs to Google Analytics without checking for user consent, which is a violation of GDPR as it requires explicit consent for tracking.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E10-01",
     "edit": "E10",
     "role": "trigger",
     "clause": "P09",
     "check": "TRACKING_BEFORE_CONSENT",
     "file_path": "client/src/AppBundle/Controller/IndexController.php",
     "language": "PHP",
     "code": "  221       * @Route(\"/cookies\", name=\"cookies\")\n  222       */\n  223      public function cookiesAction(Request $request)\n  224      {\n  225          $form = $this->createForm(FormDir\\CookiePermissionsType::class);\n  226  \n  227          if ($request->cookies->has('cookie_policy')) {\n  228              $policy = json_decode($request->cookies->get('cookie_policy'));\n  229              $form->get('usage')->setData($policy->usage);\n  230          } else if ($request->query->get('accept') === 'all') {\n  231              $form->get('usage')->setData(true);\n  232          }\n  233  \n  234          $form->handleRequest($request);\n  235  \n  236          if ($form->isValid() || $request->query->get('accept') === 'all') {\n  237              $settings = [\n  238                  'essential' => true,\n  239                  'usage' => $form->get('usage')->getData()\n  240              ];\n  241              setcookie(\n  242                  'cookie_policy',\n  243                  json_encode($settings),\n  244                  time() + (60 * 60 * 24 * 365),\n  245                  '',\n  246                  '',\n   …",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [],
     "raised_v2": [],
     "answer_v1": "No issues found in the checks run.",
     "answer_v2": "No issues found in the checks run."
    },
    {
     "item_id": "E18-04",
     "edit": "E18",
     "role": "trigger",
     "clause": "P18",
     "check": "ERASURE_RIGHTS",
     "file_path": "api/src/EventSubscriber/UserRetentionPolicyCommandSubscriber.php",
     "language": "PHP",
     "code": "   12  \n   13  class UserRetentionPolicyCommandSubscriber implements EventSubscriberInterface\n   14  {\n   15      public function __construct(\n   16          private LoggerInterface $logger,\n   17          private DateTimeProvider $dateTimeProvider\n   18      ) {\n   19      }\n   20  \n   21      public static function getSubscribedEvents()\n   22      {\n   23          return [\n   24              UserRetentionPolicyCommandEvent::NAME => 'logEvent',\n   25          ];\n   26      }\n   27  \n   28      public function logEvent(UserRetentionPolicyCommandEvent $event)\n   29      {\n   30          $this->logger->notice('', (new AuditEvents($this->dateTimeProvider))->userAccountAutomatedDeletion(\n   31              $event->getTrigger(),\n   32              $event->getDeletedAdminUser()->getId(),\n   33              $event->getDeletedAdminUser()->getEmail(),\n   34          ));\n   35      }\n   36  }",
     "v1": "no",
     "v2": "no",
     "flip": false,
     "raised_v1": [
      "P01"
     ],
     "raised_v2": [
      "P01"
     ],
     "answer_v1": "Possible issues found:\n- [P01] PD_LOGGING\n  Lines: $this->logger->notice('', (new AuditEvents($this->dateTimeProvider))->userAccountAutomatedDeletion(\n            $event->getTrigger(),\n            $event->getDeletedAdminUser()->getId(),\n            $event->getDeletedAdminUser()->getEmail(),\n        ));\n  Why: The user's e-mail address is logged in the audit logs, which is a privacy issue as it involves writing personal data to logs.",
     "answer_v2": "Possible issues found:\n- [P01] PD_LOGGING\n  Lines: $this->logger->notice('', (new AuditEvents($this->dateTimeProvider))->userAccountAutomatedDeletion(\n            $event->getTrigger(),\n            $event->getDeletedAdminUser()->getId(),\n            $event->getDeletedAdminUser()->getEmail(),\n        ));\n  Why: The user's e-mail address is logged in the notice log, which is a privacy issue as it involves writing personal data to logs."
    }
   ]
  },
  "mastodon/mastodon": {
   "kind": "scan",
   "blurb": "Decentralised social network",
   "model": "Qwen/Qwen2.5-Coder-7B-Instruct + qlora-7b-v1 adapter",
   "energy_wh": 1.42,
   "seconds": 66,
   "retention_note": "Retention: the queue held only repository, PR number and commit SHA. Code was fetched at run time, kept in memory for 66 s and then discarded; the queue rows were deleted after the scan. This report keeps only the lines each finding cites.",
   "prs": [
    {
     "pr": 42128,
     "title": "Prefer `data-` attributes for cleanup policy toggle",
     "url": "https://github.com/mastodon/mastodon/pull/42128",
     "sha": "1b04293",
     "files": [
      {
       "path": "app/javascript/entrypoints/public.tsx",
       "findings": []
      }
     ]
    },
    {
     "pr": 42127,
     "title": "Remove unused edit profile file hook from public entrypoint",
     "url": "https://github.com/mastodon/mastodon/pull/42127",
     "sha": "2d58d40",
     "files": [
      {
       "path": "app/javascript/entrypoints/public.tsx",
       "findings": []
      }
     ]
    },
    {
     "pr": 40938,
     "title": "RSS feed for the public local timeline at \"/public/local.rss\"",
     "url": "https://github.com/mastodon/mastodon/pull/40938",
     "sha": "d05200e",
     "files": [
      {
       "path": "app/controllers/api/v1/timelines/public_controller.rb",
       "findings": [
        {
         "checks": [
          "PD_EXPOSURE"
         ],
         "articles": [
          "5(1)(f)",
          "32"
         ],
         "lines": "render json: @statuses, each_serializer: REST::StatusSerializer, relationships: StatusRelationshipsPresenter.new(@statuses, current_user&.account_id)",
         "why": "The code exposes the `account_id` of the current user in the JSON response, which could be considered personal data if it can be linked to an individual user.",
         "evidence_found": true,
         "evidence": [
          [
           "   18        format.any do",
           false
          ],
          [
           "   19          render json: @statuses, each_serializer: REST::StatusSerializer, relationships: StatusRelationshipsPresenter.new(@statuses, current_user&.account_id)",
           true
          ],
          [
           "   20        end",
           false
          ]
         ],
         "status": "possible issue",
         "note": ""
        }
       ]
      },
      {
       "path": "config/routes/web_app.rb",
       "findings": []
      },
      {
       "path": "spec/requests/api/v1/timelines/public_spec.rb",
       "findings": []
      },
      {
       "path": "spec/system/home_spec.rb",
       "findings": []
      }
     ]
    },
    {
     "pr": 42126,
     "title": "Fix child missing unique key prop error on trendings links list",
     "url": "https://github.com/mastodon/mastodon/pull/42126",
     "sha": "3d213fd",
     "files": [
      {
       "path": "app/javascript/mastodon/features/explore/links.jsx",
       "findings": []
      }
     ]
    },
    {
     "pr": 41706,
     "title": "RSS feed for trending posts at /explore.rss",
     "url": "https://github.com/mastodon/mastodon/pull/41706",
     "sha": "02ba541",
     "files": [
      {
       "path": "app/controllers/api/v1/trends/statuses_controller.rb",
       "findings": [
        {
         "checks": [
          "PD_EXPOSURE"
         ],
         "articles": [
          "5(1)(f)",
          "32"
         ],
         "lines": "render json: @statuses, each_serializer: REST::StatusSerializer",
         "why": "The code exposes personal data (user IDs) in the JSON output for statuses, which could be accessed by unauthorized parties.",
         "evidence_found": true,
         "evidence": [
          [
           "   18        format.any do",
           false
          ],
          [
           "   19          render json: @statuses, each_serializer: REST::StatusSerializer",
           true
          ],
          [
           "   20        end",
           false
          ]
         ],
         "status": "possible issue",
         "note": ""
        }
       ]
      },
      {
       "path": "config/routes/web_app.rb",
       "findings": []
      },
      {
       "path": "spec/requests/api/v1/trends/statuses_spec.rb",
       "findings": []
      },
      {
       "path": "spec/system/home_spec.rb",
       "findings": []
      }
     ]
    },
    {
     "pr": 40937,
     "title": "Prevent ElasticSearch from setting up HTTPS in dev docker container",
     "url": "https://github.com/mastodon/mastodon/pull/40937",
     "sha": "d8d36d4",
     "files": []
    },
    {
     "pr": 41802,
     "title": "Prefer theme-coloured message in account settings zone",
     "url": "https://github.com/mastodon/mastodon/pull/41802",
     "sha": "3f04088",
     "files": []
    },
    {
     "pr": 42106,
     "title": "Fix `RSpec/AggregateExamples` violations in spec/serializers/*",
     "url": "https://github.com/mastodon/mastodon/pull/42106",
     "sha": "1493532",
     "files": [
      {
       "path": "spec/serializers/rest/admin/server_check_serializer_spec.rb",
       "findings": []
      },
      {
       "path": "spec/serializers/rest/instance_serializer_spec.rb",
       "findings": []
      }
     ]
    },
    {
     "pr": 42088,
     "title": "Fix `RSpec/AggregateExamples` violations in spec/controllers/*",
     "url": "https://github.com/mastodon/mastodon/pull/42088",
     "sha": "a1bb31f",
     "files": [
      {
       "path": "spec/controllers/auth/sessions_controller_spec.rb",
       "findings": [
        {
         "checks": [
          "PD_LOGGING"
         ],
         "articles": [
          "5(1)(f)",
          "32"
         ],
         "lines": "expect(response.parsed_body)",
         "why": "The code logs the user's email address in the sign-in confirmation message, which could be considered a privacy issue as it involves logging personal data.",
         "evidence_found": true,
         "evidence": [
          [
           "  457          it 'renders sign in token authentication page and emails a generated token' do",
           false
          ],
          [
           "  458            expect(response.parsed_body)",
           true
          ],
          [
           "  459              .to have_css('p.lead', text: I18n.t('users.inactive_sign_in_confirmation'))",
           false
          ]
         ],
         "status": "possible issue",
         "note": ""
        }
       ]
      }
     ]
    },
    {
     "pr": 42089,
     "title": "Fix `RSpec/AggregateExamples` violations in spec/validators/*",
     "url": "https://github.com/mastodon/mastodon/pull/42089",
     "sha": "ff35b48",
     "files": [
      {
       "path": "spec/validators/email_address_validator_spec.rb",
       "findings": []
      },
      {
       "path": "spec/validators/existing_username_validator_spec.rb",
       "findings": []
      },
      {
       "path": "spec/validators/language_validator_spec.rb",
       "findings": []
      },
      {
       "path": "spec/validators/status_length_validator_spec.rb",
       "findings": []
      }
     ]
    }
   ]
  }
 }
};
