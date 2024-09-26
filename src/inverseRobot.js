'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  let inversed = {};
  const includeDublicat = Object.values(robot);

  for (let i = 0; i <= includeDublicat.length; i++) {
    for (let j = 0; j <= includeDublicat.length; j++) {
      if (i !== j) {
        if (includeDublicat[i] === includeDublicat[j]) {
          inversed = null;

          return inversed;
        }
      }
    }
  }

  for (const keys in robot) {
    inversed[robot[keys]] = keys;
  }

  return inversed;
}

module.exports = inverseRobot;
