const snapshots = {
  "825": [
    {
      "number": 820,
      "text": "            headers=headers,"
    },
    {
      "number": 821,
      "text": "            cookies=cookies,"
    },
    {
      "number": 822,
      "text": "            timeout=timeout,"
    },
    {
      "number": 823,
      "text": "            extensions=extensions,"
    },
    {
      "number": 824,
      "text": "        )"
    },
    {
      "number": 825,
      "text": "        return self.send(request, auth=auth, follow_redirects=follow_redirects)"
    },
    {
      "number": 826,
      "text": ""
    },
    {
      "number": 827,
      "text": "    @contextmanager"
    },
    {
      "number": 828,
      "text": "    def stream("
    }
  ],
  "914": [
    {
      "number": 909,
      "text": ""
    },
    {
      "number": 910,
      "text": "        self._set_timeout(request)"
    },
    {
      "number": 911,
      "text": ""
    },
    {
      "number": 912,
      "text": "        auth = self._build_request_auth(request, auth)"
    },
    {
      "number": 913,
      "text": ""
    },
    {
      "number": 914,
      "text": "        response = self._send_handling_auth("
    },
    {
      "number": 915,
      "text": "            request,"
    },
    {
      "number": 916,
      "text": "            auth=auth,"
    },
    {
      "number": 917,
      "text": "            follow_redirects=follow_redirects,"
    }
  ],
  "942": [
    {
      "number": 937,
      "text": "        auth_flow = auth.sync_auth_flow(request)"
    },
    {
      "number": 938,
      "text": "        try:"
    },
    {
      "number": 939,
      "text": "            request = next(auth_flow)"
    },
    {
      "number": 940,
      "text": ""
    },
    {
      "number": 941,
      "text": "            while True:"
    },
    {
      "number": 942,
      "text": "                response = self._send_handling_redirects("
    },
    {
      "number": 943,
      "text": "                    request,"
    },
    {
      "number": 944,
      "text": "                    follow_redirects=follow_redirects,"
    },
    {
      "number": 945,
      "text": "                    history=history,"
    }
  ],
  "979": [
    {
      "number": 974,
      "text": "                )"
    },
    {
      "number": 975,
      "text": ""
    },
    {
      "number": 976,
      "text": "            for hook in self._event_hooks[\"request\"]:"
    },
    {
      "number": 977,
      "text": "                hook(request)"
    },
    {
      "number": 978,
      "text": ""
    },
    {
      "number": 979,
      "text": "            response = self._send_single_request(request)"
    },
    {
      "number": 980,
      "text": "            try:"
    },
    {
      "number": 981,
      "text": "                for hook in self._event_hooks[\"response\"]:"
    },
    {
      "number": 982,
      "text": "                    hook(response)"
    }
  ],
  "1014": [
    {
      "number": 1009,
      "text": "            raise RuntimeError("
    },
    {
      "number": 1010,
      "text": "                \"Attempted to send an async request with a sync Client instance.\""
    },
    {
      "number": 1011,
      "text": "            )"
    },
    {
      "number": 1012,
      "text": ""
    },
    {
      "number": 1013,
      "text": "        with request_context(request=request):"
    },
    {
      "number": 1014,
      "text": "            response = transport.handle_request(request)"
    },
    {
      "number": 1015,
      "text": ""
    },
    {
      "number": 1016,
      "text": "        assert isinstance(response.stream, SyncByteStream)"
    },
    {
      "number": 1017,
      "text": ""
    }
  ]
};
