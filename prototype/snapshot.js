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
    },
    {
      "number": 829,
      "text": "        self,"
    },
    {
      "number": 830,
      "text": "        method: str,"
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
    },
    {
      "number": 918,
      "text": "            history=[],"
    },
    {
      "number": 919,
      "text": "        )"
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
    },
    {
      "number": 946,
      "text": "                )"
    },
    {
      "number": 947,
      "text": "                try:"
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
    },
    {
      "number": 983,
      "text": "                response.history = list(history)"
    },
    {
      "number": 984,
      "text": ""
    }
  ],
  "988": [
    {
      "number": 983,
      "text": "                response.history = list(history)"
    },
    {
      "number": 984,
      "text": ""
    },
    {
      "number": 985,
      "text": "                if not response.has_redirect_location:"
    },
    {
      "number": 986,
      "text": "                    return response"
    },
    {
      "number": 987,
      "text": ""
    },
    {
      "number": 988,
      "text": "                request = self._build_redirect_request(request, response)"
    },
    {
      "number": 989,
      "text": "                history = history + [response]"
    },
    {
      "number": 990,
      "text": ""
    },
    {
      "number": 991,
      "text": "                if follow_redirects:"
    },
    {
      "number": 992,
      "text": "                    response.read()"
    },
    {
      "number": 993,
      "text": "                else:"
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
    },
    {
      "number": 1018,
      "text": "        response.request = request"
    },
    {
      "number": 1019,
      "text": "        response.stream = BoundSyncStream("
    }
  ],
  "1540": [
    {
      "number": 1535,
      "text": "            headers=headers,"
    },
    {
      "number": 1536,
      "text": "            cookies=cookies,"
    },
    {
      "number": 1537,
      "text": "            timeout=timeout,"
    },
    {
      "number": 1538,
      "text": "            extensions=extensions,"
    },
    {
      "number": 1539,
      "text": "        )"
    },
    {
      "number": 1540,
      "text": "        return await self.send(request, auth=auth, follow_redirects=follow_redirects)"
    },
    {
      "number": 1541,
      "text": ""
    },
    {
      "number": 1542,
      "text": "    @asynccontextmanager"
    },
    {
      "number": 1543,
      "text": "    async def stream("
    },
    {
      "number": 1544,
      "text": "        self,"
    },
    {
      "number": 1545,
      "text": "        method: str,"
    }
  ],
  "1629": [
    {
      "number": 1624,
      "text": ""
    },
    {
      "number": 1625,
      "text": "        self._set_timeout(request)"
    },
    {
      "number": 1626,
      "text": ""
    },
    {
      "number": 1627,
      "text": "        auth = self._build_request_auth(request, auth)"
    },
    {
      "number": 1628,
      "text": ""
    },
    {
      "number": 1629,
      "text": "        response = await self._send_handling_auth("
    },
    {
      "number": 1630,
      "text": "            request,"
    },
    {
      "number": 1631,
      "text": "            auth=auth,"
    },
    {
      "number": 1632,
      "text": "            follow_redirects=follow_redirects,"
    },
    {
      "number": 1633,
      "text": "            history=[],"
    },
    {
      "number": 1634,
      "text": "        )"
    }
  ],
  "1657": [
    {
      "number": 1652,
      "text": "        auth_flow = auth.async_auth_flow(request)"
    },
    {
      "number": 1653,
      "text": "        try:"
    },
    {
      "number": 1654,
      "text": "            request = await auth_flow.__anext__()"
    },
    {
      "number": 1655,
      "text": ""
    },
    {
      "number": 1656,
      "text": "            while True:"
    },
    {
      "number": 1657,
      "text": "                response = await self._send_handling_redirects("
    },
    {
      "number": 1658,
      "text": "                    request,"
    },
    {
      "number": 1659,
      "text": "                    follow_redirects=follow_redirects,"
    },
    {
      "number": 1660,
      "text": "                    history=history,"
    },
    {
      "number": 1661,
      "text": "                )"
    },
    {
      "number": 1662,
      "text": "                try:"
    }
  ],
  "1694": [
    {
      "number": 1689,
      "text": "                )"
    },
    {
      "number": 1690,
      "text": ""
    },
    {
      "number": 1691,
      "text": "            for hook in self._event_hooks[\"request\"]:"
    },
    {
      "number": 1692,
      "text": "                await hook(request)"
    },
    {
      "number": 1693,
      "text": ""
    },
    {
      "number": 1694,
      "text": "            response = await self._send_single_request(request)"
    },
    {
      "number": 1695,
      "text": "            try:"
    },
    {
      "number": 1696,
      "text": "                for hook in self._event_hooks[\"response\"]:"
    },
    {
      "number": 1697,
      "text": "                    await hook(response)"
    },
    {
      "number": 1698,
      "text": ""
    },
    {
      "number": 1699,
      "text": "                response.history = list(history)"
    }
  ],
  "1704": [
    {
      "number": 1699,
      "text": "                response.history = list(history)"
    },
    {
      "number": 1700,
      "text": ""
    },
    {
      "number": 1701,
      "text": "                if not response.has_redirect_location:"
    },
    {
      "number": 1702,
      "text": "                    return response"
    },
    {
      "number": 1703,
      "text": ""
    },
    {
      "number": 1704,
      "text": "                request = self._build_redirect_request(request, response)"
    },
    {
      "number": 1705,
      "text": "                history = history + [response]"
    },
    {
      "number": 1706,
      "text": ""
    },
    {
      "number": 1707,
      "text": "                if follow_redirects:"
    },
    {
      "number": 1708,
      "text": "                    await response.aread()"
    },
    {
      "number": 1709,
      "text": "                else:"
    }
  ],
  "1730": [
    {
      "number": 1725,
      "text": "            raise RuntimeError("
    },
    {
      "number": 1726,
      "text": "                \"Attempted to send an sync request with an AsyncClient instance.\""
    },
    {
      "number": 1727,
      "text": "            )"
    },
    {
      "number": 1728,
      "text": ""
    },
    {
      "number": 1729,
      "text": "        with request_context(request=request):"
    },
    {
      "number": 1730,
      "text": "            response = await transport.handle_async_request(request)"
    },
    {
      "number": 1731,
      "text": ""
    },
    {
      "number": 1732,
      "text": "        assert isinstance(response.stream, AsyncByteStream)"
    },
    {
      "number": 1733,
      "text": "        response.request = request"
    },
    {
      "number": 1734,
      "text": "        response.stream = BoundAsyncStream("
    },
    {
      "number": 1735,
      "text": "            response.stream, response=response, start=start"
    }
  ]
};
