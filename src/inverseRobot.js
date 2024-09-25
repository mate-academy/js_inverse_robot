'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robot1 = {};
  let count = 0;

  for (const key in robot) {
    if (!robot1[robot[key]]) {
      robot1[robot[key]] = key;
    } else {
      count++;
    }
  }

  if (count > 0) {
    return null;
  } else {
    return robot1;
  }
}

module.exports = inverseRobot;
