'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const res = {};
  let nullResult = false;

  for (const key in robot) {
    const value = robot[key];

    if (res[value] === undefined) {
      res[value] = key;
    } else {
      nullResult = true;
      break;
    }
  }

  return nullResult === false ? res : null;
}

module.exports = inverseRobot;
