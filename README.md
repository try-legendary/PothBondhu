# PothBondhu · পথবন্ধু

[![Java checks](https://github.com/try-legendary/PothBondhu/actions/workflows/pothbondhu.yml/badge.svg)](https://github.com/try-legendary/PothBondhu/actions/workflows/pothbondhu.yml)

**Would you spend 17 more minutes on the road to save ৳25?** Compare three ways to get from Mirpur 10 to North South University, then close a waterlogged road and see which routes remain.

**[Try the interactive demo](https://try-legendary.github.io/PothBondhu/)** · [First contribution](https://github.com/try-legendary/PothBondhu/issues/1) · [Help verify a route](https://github.com/try-legendary/PothBondhu/issues/new?template=pothbondhu-route.yml)

**বাংলায় ব্যবহার করুন।** ডেমোতে বাংলা বেছে নিন। মিরপুর ১০ থেকে এনএসইউ যাওয়ার সময় ও ভাড়া তুলনা করুন। কোনো রাস্তায় পানি জমলে সেটি বাদ দিয়ে বিকল্প পথ দেখুন।

> This prototype uses nine Dhaka locations with fictional connections, times and fares. Please don't use it for travel. এটি নমুনা তথ্য। বাস্তব যাত্রার জন্য ব্যবহার করবেন না।

[![PothBondhu showing three sample routes from Mirpur 10 to NSU](demo/planner.png)](https://try-legendary.github.io/PothBondhu/)

## License and paid use

PothBondhu is **source-available**. Anyone can contribute for free. Noncommercial use is free under the [community license](LICENSE). **Commercial use requires a separate paid agreement** with Sk. Rakinul Haque. [Request commercial terms](COMMERCIAL.md).

সবাই বিনা খরচে অবদান রাখতে পারেন। বাণিজ্যিক ব্যবহারের আগে আলাদা অর্থপ্রদানের চুক্তি প্রয়োজন।

Contributors keep ownership and must [explicitly allow paid sublicensing](CLA.md) before their work is merged.

## Help build the next version

- **Know Bangla?** [Translate the remaining screen reader labels](https://github.com/try-legendary/PothBondhu/issues/1).
- **Write JavaScript?** [Show the time and fare trade-off on each route](https://github.com/try-legendary/PothBondhu/issues/2).
- **Commute to NSU?** [Document a service or transfer](https://github.com/try-legendary/PothBondhu/issues/new?template=pothbondhu-route.yml). Include a date and a public source or a first-hand observation.

## Run locally

With JDK 17 or newer on Linux or macOS, run these commands.

```sh
git clone https://github.com/try-legendary/PothBondhu.git
cd PothBondhu
sh build.sh
java -jar PothBondhu.jar
```

If you already have the packaged JAR, skip the build step. Open [the planner](http://127.0.0.1:8080) in a browser. Stop the server with Ctrl+C. If port 8080 is busy, run `java -jar PothBondhu.jar 9090` and open http://127.0.0.1:9090 instead.

## Try a detour

1. Start with Mirpur 10 to NSU. The fastest option takes 47 minutes and costs ৳60.
2. Select Cheapest. The 64-minute option saves ৳25.
3. Switch back to Fastest. Mark Mirpur 10 – ECB as waterlogged. The fastest remaining route takes 54 minutes.
4. Select a different card to highlight its stops. Remove the restriction to restore all options.

The saved commute stores endpoints, language and sorting in this browser. Road restrictions disappear on reload. Nothing is sent to other users. There is no community verification or live transport feed.

## Read the code

Start with [Planner.java](src/Planner.java). A road connects two stops in both directions. The search follows one road at a time, skipping closed roads and previously visited stops. At the destination it saves a copy of the path. It then backs up one step and tries another road. This is depth-first search with backtracking.

For example, Mirpur 10 → ECB → Kuril → NSU adds 16 + 19 + 12 minutes. The planner sorts completed paths by time or fare and keeps the first three. Ties use the other measure. Enumerating paths can take factorial time in a dense network. Use a shortest-path algorithm and a bounded alternatives search before expanding citywide.

[App.java](src/App.java) starts a loopback-only HTTP server using the JDK. The browser requests [sample routes](http://127.0.0.1:8080/routes?from=mirpur&to=nsu&sort=time). Each response line contains minutes, fare and stop IDs. The optional closed parameter uses comma-separated zero-based road positions. [app.js](web/app.js) handles translation, form controls and map drawing.

[PlannerTest.java](test/PlannerTest.java) runs during the build. It checks both rankings across all 72 directed pairs, example prices and times, detours, unreachable destinations and invalid inputs. No external libraries are required.

## Help make the first real commute possible

We need evidence for a single direction of travel before adding real services. The first candidate is Mirpur 10 toward NSU. A direct bus is not assumed.

- [Choose a starter task or learn how to submit a pull request](CONTRIBUTING.md)
- [Propose a route with supporting evidence](https://github.com/try-legendary/PothBondhu/issues/new?template=pothbondhu-route.yml)
- [Report a bug or suggest a feature](https://github.com/try-legendary/PothBondhu/issues/new?title=%5BPothBondhu%5D%20)
- [See existing discussions](https://github.com/try-legendary/PothBondhu/issues?q=is%3Aissue%20PothBondhu)

Run `sh check.sh` with JDK 17+, curl and a POSIX shell to check the Java code and the packaged HTTP endpoints.
